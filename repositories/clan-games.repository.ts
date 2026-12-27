/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * repositories/clan-games.repository.ts
 *
 * Responsabilidade:
 * Centralizar o acesso ao banco de dados relacionado aos
 * Jogos do Clã.
 *
 * Estratégia:
 * - criar ou localizar uma edição por clã e temporada;
 * - registrar baselines individuais;
 * - atualizar snapshots do achievement "Games Champion";
 * - calcular e persistir a pontuação corrente;
 * - permitir consultas para rankings e histórico.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 26/12/2026
 *
 * Versão:
 * 0.9.2
 *
 * Status:
 * 🚧 Em desenvolvimento
 * ==========================================================
 */

import { database } from "@/lib/db/database";
import { capClanGamesPoints, getClanGamesPointsLimit } from "@/services/clan-games-score-policy";

export type ClanGamesEventRecord = {
  id: number;
  clan_tag: string;
  season: string;
  state: string;
  total_points: number;

  baseline_captured_at: string | null;
  started_at: string | null;
  ended_at: string | null;
  scheduled_starts_at: string | null;
  scheduled_ends_at: string | null;

  finalization_started_at: string | null;
  finalization_attempts: number;
  finalization_last_total: number | null;
  finalization_stable_count: number;
  finalization_last_observed_at: string | null;

  created_at: string;
  updated_at: string;
};

export type ClanGamesMemberRecord = {
  id: number;
  clan_games_event_id: number;
  player_tag: string;
  player_name: string;
  baseline_points: number;
  current_points: number;
  final_rank: number | null;
  games_champion_baseline: number | null;
  games_champion_current: number | null;
  baseline_captured_at: string | null;
  last_collected_at: string | null;
  created_at: string;
  updated_at: string;
};

export type UpsertClanGamesMemberInput = {
  eventId: number;
  playerTag: string;
  playerName: string;
  baselinePoints: number;
  gamesChampionBaseline: number | null;
  capturedAt: string;
  refreshScheduledBaseline?: boolean;
};

/**
 * Localiza uma edição específica dos Jogos do Clã.
 */
export function findClanGamesEvent(
  clanTag: string,
  season: string,
): ClanGamesEventRecord | null {
  const statement = database.prepare(`
    SELECT *
    FROM clan_games_events
    WHERE clan_tag = ?
      AND season = ?
    LIMIT 1
  `);

  const row = statement.get(clanTag, season) as
    | ClanGamesEventRecord
    | undefined;

  return row ?? null;
}

/**
 * Cria a edição dos Jogos do Clã caso ainda não exista.
 *
 * Se ela já existir, apenas devolve o registro existente.
 */
export function ensureClanGamesEvent(
  clanTag: string,
  season: string,
  capturedAt: string,
  window?: { startsAt: string; endsAt: string },
): ClanGamesEventRecord {
  database
    .prepare(
      `
      INSERT INTO clan_games_events (
        clan_tag,
        season,
        state,
        total_points,
        baseline_captured_at,
        scheduled_starts_at,
        scheduled_ends_at,
        created_at,
        updated_at
      )
      VALUES (?, ?, 'active', 0, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
      ON CONFLICT(clan_tag, season) DO UPDATE SET
        baseline_captured_at = COALESCE(
          clan_games_events.baseline_captured_at,
          excluded.baseline_captured_at
        ),
        scheduled_starts_at = COALESCE(clan_games_events.scheduled_starts_at, excluded.scheduled_starts_at),
        scheduled_ends_at = COALESCE(clan_games_events.scheduled_ends_at, excluded.scheduled_ends_at),
        updated_at = CURRENT_TIMESTAMP
      WHERE clan_games_events.state = 'active'
    `,
    )
    .run(clanTag, season, capturedAt, window?.startsAt ?? null, window?.endsAt ?? null);

  const event = findClanGamesEvent(clanTag, season);

  if (!event) {
    throw new Error(
      `Não foi possível criar ou localizar os Jogos do Clã ${season} para ${clanTag}.`,
    );
  }

  return event;
}

/**
 * Registra o baseline individual de um membro.
 *
 * Preserva referências manuais e só atualiza referências agendadas antes da abertura.
 */
export function upsertClanGamesMemberBaseline(
  input: UpsertClanGamesMemberInput,
): void {
  const event = findClanGamesEventById(input.eventId);
  if (!event || event.state !== "active") return;
  const currentPoints = capClanGamesPoints(event.season, input.baselinePoints);
  const refresh = `
    @refresh = 1
    AND clan_games_members.baseline_points = 0
    AND clan_games_members.current_points = 0
    AND clan_games_members.final_rank IS NULL
    AND clan_games_members.last_collected_at = clan_games_members.baseline_captured_at
    AND clan_games_members.baseline_captured_at >= (
      SELECT strftime('%Y-%m-%dT%H:%M:%fZ', scheduled_starts_at, '-1 hour')
      FROM clan_games_events WHERE id = @eventId
    )
    AND clan_games_members.baseline_captured_at < excluded.baseline_captured_at
    AND clan_games_members.games_champion_baseline <= excluded.games_champion_baseline
  `;

  database
    .prepare(
      `
      INSERT INTO clan_games_members (
        clan_games_event_id,
        player_tag,
        player_name,
        baseline_points,
        current_points,
        games_champion_baseline,
        games_champion_current,
        baseline_captured_at,
        last_collected_at,
        created_at,
        updated_at
      )
      SELECT @eventId, @playerTag, @playerName, @points, @currentPoints,
        @achievement, @achievement, @capturedAt, @capturedAt, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
      WHERE EXISTS (
        SELECT 1 FROM clan_games_events WHERE id = @eventId AND state = 'active'
          AND (scheduled_starts_at IS NULL OR @capturedAt < scheduled_starts_at)
          AND (@refresh = 0 OR (@capturedAt >= strftime('%Y-%m-%dT%H:%M:%fZ', scheduled_starts_at, '-1 hour')
            AND julianday('now') < julianday(scheduled_starts_at)))
      )

      ON CONFLICT(clan_games_event_id, player_tag) DO UPDATE SET
        player_name = excluded.player_name,

        baseline_points =
          clan_games_members.baseline_points,

        games_champion_baseline = CASE WHEN ${refresh} THEN excluded.games_champion_baseline
          ELSE COALESCE(clan_games_members.games_champion_baseline, excluded.games_champion_baseline) END,

        games_champion_current = CASE WHEN ${refresh} THEN excluded.games_champion_current
          ELSE COALESCE(clan_games_members.games_champion_current, excluded.games_champion_current) END,

        baseline_captured_at = CASE WHEN ${refresh} THEN excluded.baseline_captured_at
          ELSE COALESCE(clan_games_members.baseline_captured_at, excluded.baseline_captured_at) END,

        last_collected_at = CASE WHEN ${refresh} THEN excluded.last_collected_at
          ELSE COALESCE(clan_games_members.last_collected_at, excluded.last_collected_at) END,

        updated_at = CURRENT_TIMESTAMP
    `,
    )
    .run({
      eventId: input.eventId,
      playerTag: input.playerTag,
      playerName: input.playerName,
      points: input.baselinePoints,
      currentPoints,
      achievement: input.gamesChampionBaseline,
      capturedAt: input.capturedAt,
      refresh: Number(input.refreshScheduledBaseline === true),
    });
}

/**
 * Atualiza o snapshot acumulado de Games Champion
 * e recalcula a pontuação atual da edição.
 */
export function updateClanGamesMemberSnapshot(
  eventId: number,
  playerTag: string,
  gamesChampionCurrent: number,
  collectedAt: string,
): void {
  if (!Number.isSafeInteger(gamesChampionCurrent) || gamesChampionCurrent < 0) {
    throw new Error("Valor inválido para a conquista Games Champion.");
  }

  const member = database
    .prepare(
      `
      SELECT *
      FROM clan_games_members
      WHERE clan_games_event_id = ?
        AND player_tag = ?
      LIMIT 1
    `,
    )
    .get(eventId, playerTag) as ClanGamesMemberRecord | undefined;

  if (!member) {
    return;
  }

  if (
    member.games_champion_current !== null &&
    gamesChampionCurrent < member.games_champion_current
  ) {
    throw new Error("A leitura de Games Champion regrediu.");
  }

  const baselineAchievement =
    member.games_champion_baseline ?? gamesChampionCurrent;

  const delta = Math.max(0, gamesChampionCurrent - baselineAchievement);

  const event = findClanGamesEventById(eventId);
  if (!event || event.state !== "active") return;

  // Preserve o achievement vitalício bruto; limite apenas a pontuação da edição.
  const currentPoints = capClanGamesPoints(event.season, member.baseline_points + delta);

  database
    .prepare(
      `
      UPDATE clan_games_members
      SET
        games_champion_current = ?,
        current_points = ?,
        last_collected_at = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE clan_games_event_id = ?
        AND player_tag = ?
        AND (last_collected_at IS NULL OR last_collected_at <= ?)
        AND (games_champion_current IS NULL OR games_champion_current <= ?)
        AND EXISTS (
          SELECT 1 FROM clan_games_events
          WHERE id = clan_games_members.clan_games_event_id AND state = 'active'
        )
    `,
    )
    .run(
      gamesChampionCurrent,
      currentPoints,
      collectedAt,
      eventId,
      playerTag,
      collectedAt,
      gamesChampionCurrent,
    );
}

/**
 * Recalcula a pontuação total do clã a partir
 * da soma das pontuações individuais persistidas.
 */
export function refreshClanGamesEventTotal(eventId: number): number {
  const result = database
    .prepare(
      `
      SELECT
        COALESCE(SUM(current_points), 0) AS total
      FROM clan_games_members
      WHERE clan_games_event_id = ?
    `,
    )
    .get(eventId) as { total: number };

  const total = Number(result.total ?? 0);

  database
    .prepare(
      `
      UPDATE clan_games_events
      SET
        total_points = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ? AND state = 'active'
    `,
    )
    .run(total, eventId);

  return total;
}

/**
 * Lista todos os membros de uma edição,
 * ordenados pela pontuação atual.
 */
export function listClanGamesMembers(eventId: number): ClanGamesMemberRecord[] {
  return database
    .prepare(
      `
      SELECT *
      FROM clan_games_members
      WHERE clan_games_event_id = ?
      ORDER BY
        CASE
          WHEN final_rank IS NOT NULL THEN 0
          ELSE 1
        END ASC,
        final_rank ASC,
        current_points DESC,
        player_name COLLATE NOCASE ASC
    `,
    )
    .all(eventId) as ClanGamesMemberRecord[];
}

/**
 * Corrige a pontuação manual de baseline de um membro já persistido.
 *
 * Não altera o snapshot do achievement Games Champion.
 */
export function updateClanGamesBaselinePoints(
  eventId: number,
  playerTag: string,
  baselinePoints: number,
) {
  const db = database;
  const event = findClanGamesEventById(eventId);
  if (!event || event.state !== "active") return;
  // Valida a referência manual sem modificar o contador vitalício.
  capClanGamesPoints(event.season, baselinePoints);
  const maximum = getClanGamesPointsLimit(event.season);

  db.prepare(
    `
    UPDATE clan_games_members
    SET
      baseline_points = ?,
      current_points = MIN(COALESCE(?, 9223372036854775807), ? + MAX(
        0,
        COALESCE(
          games_champion_current,
          games_champion_baseline,
          0
        )
        -
        COALESCE(
          games_champion_baseline,
          games_champion_current,
          0
        )
      )),
      updated_at = CURRENT_TIMESTAMP
    WHERE clan_games_event_id = ?
      AND player_tag = ?
      AND EXISTS (
        SELECT 1 FROM clan_games_events
        WHERE id = clan_games_members.clan_games_event_id AND state = 'active'
      )
  `,
  ).run(baselinePoints, maximum, baselinePoints, eventId, playerTag);
  refreshClanGamesEventTotal(eventId);
}

/**
 * Localiza a edição mais recente dos Jogos do Clã
 * para um determinado clã.
 *
 * Utilizado pelas páginas de Event Intelligence
 * para exibir automaticamente o evento mais recente,
 * sem depender de uma temporada fixa no frontend.
 */
export function findLatestClanGamesEvent(
  clanTag: string,
): ClanGamesEventRecord | null {
  const statement = database.prepare(`
    SELECT *
    FROM clan_games_events
    WHERE clan_tag = ?
    ORDER BY
      season DESC,
      id DESC
    LIMIT 1
  `);

  const row = statement.get(clanTag) as ClanGamesEventRecord | undefined;

  return row ?? null;
}

/**
 * Lista todas as edições ativas dos Jogos do Clã.
 *
 * O collector usa esta função para descobrir automaticamente
 * quais clãs e temporadas precisam ser atualizados.
 *
 * Dessa forma, o motor deixa de depender de tags ou temporadas
 * hardcoded no serviço.
 */
export function listActiveClanGamesEvents(): ClanGamesEventRecord[] {
  return database
    .prepare(
      `
      SELECT *
      FROM clan_games_events
      WHERE state = 'active'
      ORDER BY
        season ASC,
        clan_tag ASC,
        id ASC
    `,
    )
    .all() as ClanGamesEventRecord[];
}

/**
 * Arquiva a pontuação e a classificação com os participantes da edição.
 */
export function completeClanGamesEvent(eventId: number, endedAt: string): void {
  database.exec("SAVEPOINT complete_clan_games_event");

  try {
    const event = findClanGamesEventById(eventId);
    const maximum = event ? getClanGamesPointsLimit(event.season) : null;
    if (event?.state === "active" && maximum !== null && database.prepare(`
      SELECT 1 FROM clan_games_members
      WHERE clan_games_event_id = ? AND current_points > ? LIMIT 1
    `).get(eventId, maximum)) {
      throw new Error("CLAN_GAMES_SCORE_REPAIR_REQUIRED");
    }

    const result = database.prepare(`
      UPDATE clan_games_events
      SET
        state = 'completed',
        ended_at = ?,
        total_points = (
          SELECT COALESCE(SUM(current_points), 0)
          FROM clan_games_members
          WHERE clan_games_event_id = clan_games_events.id
        ),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ? AND state = 'active'
    `).run(endedAt, eventId);

    if (Number(result.changes) > 0) {
      database.prepare(`
        UPDATE clan_games_members
        SET final_rank = NULL
        WHERE clan_games_event_id = ? AND final_rank IS NOT NULL
      `).run(eventId);

      database.prepare(`
        WITH ranked AS MATERIALIZED (
          SELECT id, ROW_NUMBER() OVER (
            ORDER BY current_points DESC, player_name COLLATE NOCASE, player_tag
          ) AS position
          FROM clan_games_members
          WHERE clan_games_event_id = ? AND current_points > 0
        )
        UPDATE clan_games_members
        SET final_rank = (
          SELECT position FROM ranked WHERE ranked.id = clan_games_members.id
        )
        WHERE clan_games_event_id = ? AND current_points > 0
      `).run(eventId, eventId);
    }

    database.exec("RELEASE complete_clan_games_event");
  } catch (error) {
    database.exec("ROLLBACK TO complete_clan_games_event");
    database.exec("RELEASE complete_clan_games_event");
    throw error;
  }
}

/**
 * Localiza uma edição dos Jogos do Clã pelo ID interno.
 */
export function findClanGamesEventById(
  eventId: number,
): ClanGamesEventRecord | null {
  const row = database
    .prepare(
      `
      SELECT *
      FROM clan_games_events
      WHERE id = ?
      LIMIT 1
    `,
    )
    .get(eventId) as ClanGamesEventRecord | undefined;

  return row ?? null;
}

/**
 * ============================================================================
 * RECONCILIAÇÃO DE FINALIZAÇÃO
 * ============================================================================
 */

export interface ClanGamesFinalizationReconciliation {
  eventId: number;

  attempts: number;
  lastTotal: number;
  stableCount: number;

  startedAt: string;
  lastObservedAt: string;
}

/**
 * Registra uma nova observação durante a reconciliação final
 * de uma edição dos Jogos do Clã.
 *
 * Regras:
 *
 * - primeira observação:
 *   stableCount = 1
 *
 * - total igual à observação anterior:
 *   stableCount += 1
 *
 * - total diferente:
 *   stableCount volta para 1
 *
 * Isso permite distinguir quantidade de tentativas de
 * quantidade de resultados consecutivamente estáveis.
 */
export function registerClanGamesFinalizationObservation(
  eventId: number,
  observedTotal: number,
  observedAt: string,
): ClanGamesFinalizationReconciliation {
  const event = findClanGamesEventById(eventId);

  if (!event) {
    throw new Error(`Evento de Clan Games ${eventId} não encontrado.`);
  }

  if (event.state !== "active") {
    throw new Error(
      `Evento de Clan Games ${eventId} não está ativo. Estado atual: ${event.state}.`,
    );
  }

  const previousTotal = event.finalization_last_total;

  const stableCount =
    previousTotal !== null && previousTotal === observedTotal
      ? event.finalization_stable_count + 1
      : 1;

  const attempts = event.finalization_attempts + 1;

  const startedAt = event.finalization_started_at ?? observedAt;

  database
    .prepare(
      `
      UPDATE clan_games_events
      SET
        finalization_started_at = ?,
        finalization_attempts = ?,
        finalization_last_total = ?,
        finalization_stable_count = ?,
        finalization_last_observed_at = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
        AND state = 'active'
    `,
    )
    .run(startedAt, attempts, observedTotal, stableCount, observedAt, eventId);

  return {
    eventId,
    attempts,
    lastTotal: observedTotal,
    stableCount,
    startedAt,
    lastObservedAt: observedAt,
  };
}

/**
 * ============================================================================
 * HISTÓRICO INDIVIDUAL DE JOGOS DO CLÃ
 * ============================================================================
 */

export type PlayerClanGamesHistoryRecord = {
  event_id: number;
  clan_tag: string;
  season: string;
  state: string;
  total_points: number;
  ended_at: string | null;

  player_tag: string;
  player_name: string;
  points: number;
  final_rank: number | null;
};

/**
 * Lista todas as participações conhecidas de um jogador
 * nos Jogos do Clã.
 *
 * O histórico é baseado nos participantes persistidos em cada
 * evento, portanto continua existindo mesmo que o jogador deixe
 * posteriormente o clã.
 */
export function listPlayerClanGamesHistory(
  playerTag: string,
): PlayerClanGamesHistoryRecord[] {
  return database
    .prepare(
      `
        SELECT
          event.id AS event_id,
          event.clan_tag,
          event.season,
          event.state,
          event.total_points,
          event.ended_at,

          member.player_tag,
          member.player_name,
          member.current_points AS points,
          member.final_rank

        FROM clan_games_members AS member

        INNER JOIN clan_games_events AS event
          ON event.id = member.clan_games_event_id

        WHERE member.player_tag = ?

        ORDER BY
          event.season DESC,
          event.id DESC
      `,
    )
    .all(playerTag) as PlayerClanGamesHistoryRecord[];
}
