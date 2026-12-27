/**
 * ==========================================================
 * Kings of Doom Command Center
 * Arquivo: services/clan-games-score-repair.service.ts
 * Responsabilidade: reconciliar pontuações ativas sem alterar snapshots brutos.
 * Autor: stigmandroid
 * Última atualização: 26/12/2026
 * ==========================================================
 */

import type { DatabaseSync } from "node:sqlite";
import { getClanGamesPointsLimit } from "./clan-games-score-policy";

type EventRepair = {
  eventId: number;
  clanTag: string;
  state: string;
  finalizationAttempts: number;
  excessRows: number;
  excessPoints: number;
  previousTotal: number;
  correctedTotal: number;
};

export function planClanGamesScoreRepair(db: DatabaseSync, season: string) {
  const maximum = getClanGamesPointsLimit(season);
  if (maximum === null) throw new Error("CLAN_GAMES_LIMIT_NOT_CONFIRMED");

  const rows = db.prepare(`
    SELECT e.id AS eventId, e.clan_tag AS clanTag, e.state,
      e.finalization_attempts AS finalizationAttempts,
      COALESCE(SUM(CASE WHEN m.current_points > ? THEN 1 ELSE 0 END), 0) AS excessRows,
      COALESCE(SUM(MAX(m.current_points - ?, 0)), 0) AS excessPoints,
      e.total_points AS previousTotal,
      COALESCE(SUM(MIN(m.current_points, ?)), 0) AS correctedTotal
    FROM clan_games_events e
    LEFT JOIN clan_games_members m ON m.clan_games_event_id = e.id
    WHERE e.season = ?
    GROUP BY e.id ORDER BY e.id
  `).all(maximum, maximum, maximum, season) as EventRepair[];

  if (!rows.length) throw new Error("CLAN_GAMES_EDITION_NOT_FOUND");
  const affected = rows.filter(row =>
    row.excessRows > 0 || row.previousTotal !== row.correctedTotal);
  return {
    season, maximum,
    events: rows.length,
    affectedRows: affected.reduce((sum, row) => sum + row.excessRows, 0),
    excessPoints: affected.reduce((sum, row) => sum + row.excessPoints, 0),
    blockedEvents: affected.filter(row =>
      row.state !== "active" || row.finalizationAttempts !== 0).length,
    affected,
  };
}

// O chamador mantém BEGIN IMMEDIATE e valida o backup antes da escrita.
// Não altera edições encerradas ou em reconciliação, rankings finais ou a API bruta.
export function repairClanGamesScores(db: DatabaseSync, season: string) {
  if (!db.isTransaction) throw new Error("CLAN_GAMES_REPAIR_TRANSACTION_REQUIRED");
  const plan = planClanGamesScoreRepair(db, season);
  if (plan.blockedEvents) throw new Error("CLAN_GAMES_REPAIR_BLOCKED");

  const members = db.prepare(`
    UPDATE clan_games_members SET current_points = ?, updated_at = CURRENT_TIMESTAMP
    WHERE clan_games_event_id = ? AND current_points > ?
  `);
  const events = db.prepare(`
    UPDATE clan_games_events SET total_points = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ? AND state = 'active' AND finalization_attempts = 0
  `);
  for (const row of plan.affected) {
    if (Number(members.run(plan.maximum, row.eventId, plan.maximum).changes) !== row.excessRows) {
      throw new Error("CLAN_GAMES_REPAIR_MEMBER_MISMATCH");
    }
    if (Number(events.run(row.correctedTotal, row.eventId).changes) !== 1) {
      throw new Error("CLAN_GAMES_REPAIR_EVENT_MISMATCH");
    }
  }
  const after = planClanGamesScoreRepair(db, season);
  if (after.affected.length) throw new Error("CLAN_GAMES_REPAIR_INCOMPLETE");
  return after;
}
