/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * app/api/season-pass/route.ts
 *
 * Responsabilidade:
 * Expor ao frontend o estado público do evento automático
 * do Passe de Temporada da CWL.
 *
 * Histórico:
 *
 * - aceita ?season= para consultar um evento histórico;
 * - consultas históricas são somente leitura;
 * - nunca cria nem refaz sorteios ao abrir o histórico;
 * - sem ?season= mantém o comportamento da temporada atual.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 19/09/2026
 *
 * Versão:
 * 1.0.0
 *
 * Status:
 * 🚧 Em desenvolvimento
 * ==========================================================
 */

import { NextResponse } from "next/server";

import { getCurrentCwlGroup, getCwlWar } from "@/services/cwl.service";
import { getCwlArchiveSeasons, getLatestCwlPostSeasonSummary } from "@/services/cwl-archive.service";
import {
  getPersistedSeasonPassEventState,
  getSeasonPassEventState,
  ensureSeasonPassEventForEndedCwl,
} from "@/services/season-pass.service";

import { isAvailableCwlWarTag } from "@/types/cwl";

import type { CwlRoundWar } from "@/components/cwl/CwlRounds";

const supportedClans = {
  kod: {
    slug: "kod",
    tag: "#2GQ2UC2PV",
  },

  "kod-rec": {
    slug: "kod-rec",
    tag: "#2RU9QG9CG",
  },
} as const;

type SupportedClanSlug = keyof typeof supportedClans;

function isSupportedClanSlug(value: string): value is SupportedClanSlug {
  return value in supportedClans;
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const clanSlug = url.searchParams.get("clan");
    const requestedSeason = url.searchParams.get("season");

    if (!clanSlug || !isSupportedClanSlug(clanSlug)) {
      return NextResponse.json({ error: "Clã inválido." }, { status: 400 });
    }

    const selectedClan = supportedClans[clanSlug];

    /**
     * ==========================================================
     * CONSULTA HISTÓRICA EXPLÍCITA
     * ==========================================================
     *
     * Quando a página informa ?season=, consultamos somente o
     * evento persistido daquela combinação season + clanTag.
     *
     * Importante:
     * - não chama ensureSeasonPassEventForEndedCwl;
     * - não recalcula elegibilidade;
     * - não cria sorteio retrospectivo.
     */
    if (requestedSeason) {
      const archived = url.searchParams.get("archived") === "1";
      const month = requestedSeason.slice(0, 7);
      // Junho de 2026 teve duas edições. Nesse mês, exigimos a chave exata.
      const editions = archived && month !== "2026-06"
        ? getCwlArchiveSeasons(selectedClan.tag)
            .filter(({ season }) => season.slice(0, 7) === month)
        : [];
      const legacyMonth = editions.length === 1 && editions[0].season === requestedSeason
        ? month
        : undefined;

      const persistedEvent = getPersistedSeasonPassEventState({
        clanTag: selectedClan.tag,
        season: requestedSeason,
        archived,
        legacyMonth,
      });

      if (!persistedEvent) {
        return NextResponse.json({
          available: false,
          reason:
            "Nenhum resultado oficial do Passe de Temporada está disponível para esta edição.",
        });
      }

      return NextResponse.json({
        available: true,
        event: persistedEvent,
      });
    }

    /**
     * ==========================================================
     * TEMPORADA ATUAL
     * ==========================================================
     */
    const result = await getCurrentCwlGroup(selectedClan.tag);

    if (!result.available) {
      /**
       * A Clash API já não possui mais a CWL encerrada.
       *
       * Nesse cenário, usamos a última temporada arquivada
       * como fonte oficial da season atual do portal.
       */
      const archivedSeason = getLatestCwlPostSeasonSummary(selectedClan.tag);

      if (archivedSeason) {
        /**
         * Garante que a temporada arquivada possua seu próprio
         * evento de Passe.
         *
         * Isso também corrige temporadas encerradas que foram
         * arquivadas antes da criação do evento do Passe.
         */
        ensureSeasonPassEventForEndedCwl({
          season: archivedSeason.season,
          clanTag: selectedClan.tag,
          wars: archivedSeason.wars,
        });

        /**
         * Busca exclusivamente o Passe da mesma temporada
         * arquivada.
         */
        const persistedEvent = getPersistedSeasonPassEventState({
          clanTag: selectedClan.tag,
          season: archivedSeason.season,
        });

        if (persistedEvent) {
          return NextResponse.json({
            available: true,
            event: persistedEvent,
          });
        }
      }

      return NextResponse.json({
        available: false,
        reason: "Nenhuma temporada da CWL está disponível para este clã.",
      });
    }

    const availableWars = result.group.rounds.flatMap((round, roundIndex) =>
      round.warTags.filter(isAvailableCwlWarTag).map((warTag) => ({
        warTag,
        roundIndex,
      })),
    );

    const warResults = await Promise.all(
      availableWars.map(async ({ warTag, roundIndex }) => ({
        warTag,
        roundIndex,
        result: await getCwlWar(warTag),
      })),
    );

    const wars: CwlRoundWar[] = warResults.flatMap(
      ({ warTag, roundIndex, result: warResult }) =>
        warResult.available
          ? [
              {
                warTag,
                roundIndex,
                war: warResult.war,
              },
            ]
          : [],
    );

    const allAvailableWarsLoaded =
      availableWars.length > 0 && wars.length === availableWars.length;

    const allWarsEnded =
      wars.length > 0 && wars.every(({ war }) => war.state === "warEnded");

    const seasonEnded =
      result.group.state === "ended" && allAvailableWarsLoaded && allWarsEnded;

    const eventState = getSeasonPassEventState({
      season: result.group.season,
      clanTag: selectedClan.tag,
      wars,
      seasonEnded,
    });

    return NextResponse.json({
      available: true,
      event: eventState,
    });
  } catch (error) {
    console.error(
      "[Kings of Doom] Erro ao consultar evento do Passe de Temporada:",
      error,
    );

    return NextResponse.json(
      { error: "Não foi possível consultar o evento do Passe de Temporada." },
      { status: 500 },
    );
  }
}
