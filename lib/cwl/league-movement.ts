/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * lib/cwl/league-movement.ts
 *
 * Responsabilidade:
 * Definir vagas de promoção e rebaixamento na CWL.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 25/12/2026
 * ==========================================================
 */

type MovementSlots = readonly [promotionSlots: number, relegationSlots: number];

const standardSlots: Readonly<Partial<Record<string, MovementSlots>>> = {
  legend: [0, 2],
  "titan i": [1, 2],
  "titan ii": [1, 2],
  "titan iii": [1, 2],
  "champion i": [1, 2],
  "champion ii": [1, 2],
  "champion iii": [1, 2],
  "master i": [1, 2],
  "master ii": [2, 2],
  "master iii": [2, 2],
  "crystal i": [2, 2],
  "crystal ii": [2, 2],
  "crystal iii": [2, 2],
  "gold i": [2, 2],
  "gold ii": [2, 2],
  "gold iii": [2, 2],
  "silver i": [2, 2],
  "silver ii": [2, 2],
  "silver iii": [2, 1],
  "bronze i": [3, 1],
  "bronze ii": [3, 1],
  "bronze iii": [3, 0],
};

export function getCwlLeagueMovementSlots(
  season: string,
  leagueName?: string,
): MovementSlots | undefined {
  if (!/^\d{4}-(0[1-9]|1[0-2])(?:-\d{2})?$/.test(season)) return undefined;

  const league = leagueName?.trim().toLowerCase().replace(/\bleague\b/g, "")
    .replace(/\s+/g, " ").trim();
  if (!league || !Object.hasOwn(standardSlots, league)) return undefined;

  const month = season.slice(0, 7);
  if (month < "2026-05") {
    if (league === "champion i") return [0, 3];
    if (league === "legend" || league.startsWith("titan ")) return undefined;
  }

  // A Supercell encerrou os cortes temporários a partir de outubro de 2026.
  if (month >= "2026-05" && month < "2026-10") {
    switch (league) {
      case "master i":
      case "champion iii":
        return [2, 2];
      case "champion ii":
        if (month === "2026-06") {
          // A edição regular e a edição extra de meados de junho tiveram cortes distintos.
          if (/^2026-06(?:-0[1-3])?$/.test(season)) return [2, 1];
          if (!/^2026-06-1[6-8]$/.test(season)) return undefined;
        }
        return [2, 2];
      case "champion i":
      case "titan i":
      case "titan ii":
      case "titan iii":
        return [4, 1];
      case "legend":
        return [0, 1];
    }
  }

  return standardSlots[league];
}
