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

// Edições verificadas no histórico do clã. Use a chave completa para uma
// edição extraordinária e a chave ano-mês quando houver uma só edição.
const archivedLeagues: Readonly<Partial<Record<string, string>>> = {
  "#2GQ2UC2PV/2026-12": "Champion League II",
};

export function getArchivedCwlLeagueName(clanTag: string, season: string) {
  return archivedLeagues[`${clanTag}/${season}`] ??
    archivedLeagues[`${clanTag}/${season.slice(0, 7)}`];
}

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
        // As duas edições de junho tiveram cortes de rebaixamento diferentes.
        return month === "2026-06" ? undefined : [2, 2];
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
