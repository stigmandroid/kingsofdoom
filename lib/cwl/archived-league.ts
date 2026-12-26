/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * lib/cwl/archived-league.ts
 *
 * Responsabilidade:
 * Consultar a divisão histórica da CWL na API ClashKing.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 26/12/2026
 * ==========================================================
 */

type ArchivedCwlSeason = {
  season: string;
  warLeague?: { name?: string } | null;
};

function isArchivedCwlSeason(value: unknown): value is ArchivedCwlSeason {
  return value !== null && typeof value === "object" &&
    "season" in value && typeof value.season === "string";
}

/** Consulta a divisão registrada na edição pelo ClashKing (Creator Code: ClashKing). */
export async function getArchivedCwlLeagueName(
  clanTag: string,
  season: string,
): Promise<string | undefined> {
  const url = `https://api.clashk.ing/v2/cwl/${encodeURIComponent(clanTag)}/seasons`;
  try {
    const response = await fetch(url, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return undefined;

    const data = await response.json() as { items?: unknown } | null;
    if (!Array.isArray(data?.items)) return undefined;

    const entries = data.items.filter(isArchivedCwlSeason);
    const exact = entries.find((entry) => entry.season === season);
    // Arquivos antigos podem ter armazenado apenas o mês.
    const monthly = /^\d{4}-\d{2}$/.test(season)
      ? entries.filter((entry) => entry.season.startsWith(`${season}-`))
      : [];
    const entry = exact ?? (monthly.length === 1 ? monthly[0] : undefined);
    const name = entry?.warLeague?.name;
    return typeof name === "string" && name.trim() ? name : undefined;
  } catch {
    return undefined;
  }
}
