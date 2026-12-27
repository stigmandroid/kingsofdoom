/**
 * ==========================================================
 * Kings of Doom Command Center
 * Arquivo: services/clan-games-score-policy.ts
 * Responsabilidade: aplicar limites confirmados por edição.
 * Autor: stigmandroid
 * Última atualização: 26/12/2026
 * ==========================================================
 */

// Não extrapolar o limite confirmado de dezembro para outras edições.
// Registrar novos limites somente após confirmação das regras do evento.
const confirmedLimits: Readonly<Record<string, number>> = Object.freeze({
  "2026-12": 10_000,
});

export function getClanGamesPointsLimit(season: string): number | null {
  return Object.hasOwn(confirmedLimits, season) ? confirmedLimits[season] : null;
}

export function capClanGamesPoints(season: string, points: number): number {
  if (!Number.isSafeInteger(points) || points < 0) {
    throw new Error("CLAN_GAMES_INVALID_POINTS");
  }
  const maximum = getClanGamesPointsLimit(season);
  return maximum === null ? points : Math.min(points, maximum);
}
