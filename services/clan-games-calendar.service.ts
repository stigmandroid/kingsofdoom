/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * services/clan-games-calendar.service.ts
 *
 * Responsabilidade:
 * Calcular as janelas mensais dos Jogos do Clã.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 26/12/2026
 * ==========================================================
 */

export type ClanGamesWindow = {
  season: string;
  startsAt: string;
  endsAt: string;
};

export function getClanGamesWindow(now = new Date()): ClanGamesWindow {
  const year = now.getUTCFullYear();
  const month = now.getUTCMonth();

  return {
    season: now.toISOString().slice(0, 7),
    startsAt: new Date(Date.UTC(year, month, 22, 8)).toISOString(),
    endsAt: new Date(Date.UTC(year, month, 28, 8)).toISOString(),
  };
}

export function isClanGamesBaselineWindow(window: ClanGamesWindow, now: Date): boolean {
  const startsAt = Date.parse(window.startsAt);
  const time = now.getTime();
  return time >= startsAt - 60 * 60 * 1000 && time < startsAt;
}
