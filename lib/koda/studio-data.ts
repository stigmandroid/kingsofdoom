/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * lib/koda/studio-data.ts
 *
 * Responsabilidade:
 * Definir e projetar os dados públicos utilizados pelo Studio da KODA.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 25/12/2026
 * ==========================================================
 */

// Narrow public DTO, shared with the studio. Never return raw upstream payloads.
export type StudioKind = "arsenal" | "clan" | "rank";
type Unit = { name: string; level: number; maxLevel: number | null; village: string };
type Battle = { stars: number | null; destruction: number | null; points: number | null };
export type StudioData = {
  kind: StudioKind; tag: string; name: string; fetchedAt: string;
  stats: Record<string, string | number | null>;
  units?: Record<string, Unit[]>;
  members?: { name: string; tag: string; townHall: number | null; trophies: number | null }[];
  battles?: { source: "weekly" | "legendRecent"; attacks: Battle[] | null; defenses: Battle[] | null };
};
type Obj = Record<string, unknown>;
const obj = (x: unknown): Obj => x && typeof x === "object" && !Array.isArray(x) ? x as Obj : {};
const str = (x: unknown) => typeof x === "string" ? x.slice(0, 180) : null;
const num = (x: unknown) => typeof x === "number" && Number.isFinite(x) ? x : null;
export const normalizeStudioTag = (x: string) => {
  const tag = "#" + x.trim().toUpperCase().replace(/^#/, "");
  return /^#[0289PYLQGRJCUV]{3,15}$/.test(tag) ? tag : null;
};
const kinds = ["arsenal", "clan", "rank"] as const;
export const isStudioKind = (x: string): x is StudioKind => kinds.includes(x as StudioKind);
const units = (value: unknown): Unit[] => Array.isArray(value) ? value.slice(0, 300).flatMap(raw => {
  const u = obj(raw), name = str(u.name), level = num(u.level);
  return name && level !== null ? [{ name, level, maxLevel: num(u.maxLevel), village: str(u.village) || "" }] : [];
}) : [];
const logs = (value: unknown): Battle[] | null => Array.isArray(value) ? value.slice(0, 300).map(raw => {
  const b = obj(raw);
  return { stars: num(b.stars), destruction: num(b.destructionPercentage), points: num(b.trophies) };
}) : null;

export function projectStudioData(kind: StudioKind, tag: string, raw: unknown, ranked?: unknown): StudioData {
  const p = obj(raw);
  if (p.tag !== tag || typeof p.name !== "string" || !p.name.trim()) throw new Error("invalid_upstream");
  const data: StudioData = { kind, tag, name: p.name.slice(0, 180), fetchedAt: new Date().toISOString(), stats: {} };
  if (kind === "clan") {
    data.stats = { clanLevel: num(p.clanLevel), members: num(p.members), clanPoints: num(p.clanPoints),
      warLeague: str(obj(p.warLeague).name), capitalLeague: str(obj(p.capitalLeague).name),
      location: str(obj(p.location).name), warWins: num(p.warWins), warLosses: num(p.warLosses),
      warTies: num(p.warTies), warWinStreak: num(p.warWinStreak) };
    if (Array.isArray(p.memberList)) data.members = p.memberList.slice(0, 50).flatMap(raw => {
      const m = obj(raw), name = str(m.name), memberTag = str(m.tag);
      return name && memberTag ? [{ name, tag: memberTag, townHall: num(m.townHallLevel), trophies: num(m.trophies) }] : [];
    });
  } else {
    data.stats = { townHall: num(p.townHallLevel), clan: str(obj(p.clan).name), league: str(obj(p.leagueTier).name), trophies: num(p.trophies) };
    if (kind === "arsenal") {
      data.stats.expLevel = num(p.expLevel);
      data.stats.warStars = num(p.warStars);
      data.units = {};
      for (const key of ["heroes", "troops", "spells", "heroEquipment"]) {
        if (Array.isArray(p[key])) data.units[key] = units(p[key]);
      }
    } else {
      const r = obj(ranked);
      data.stats.season = num(p.currentLeagueSeasonId);
      const legend = p.currentLeagueGroupTag === "#0" || str(obj(p.leagueTier).name)?.toLowerCase() === "legend i";
      if (legend) {
        const entries = Array.isArray(r.items) ? r.items.filter(x => obj(x).battleType === "legend") : null;
        data.stats.globalRank = num(obj(obj(p.legendStatistics).currentSeason).rank);
        data.battles = { source: "legendRecent", attacks: logs(entries?.filter(x => obj(x).attack === true)), defenses: logs(entries?.filter(x => obj(x).attack === false)) };
      } else {
        data.battles = { source: "weekly", attacks: logs(r.attackLogs), defenses: logs(r.defenseLogs) };
      }
    }
  }
  return data;
}
// One budget per running site process, bounded storage, no untrusted IP headers.
export function createStudioLookup(fetcher: typeof fetch = fetch, now = Date.now) {
  const cache = new Map<string, { data: StudioData; until: number }>();
  const flight = new Map<string, Promise<StudioData>>();
  let starts: number[] = [];
  let active = 0;
  const fetchPublic = async (path: string, token: string): Promise<unknown> => {
    const response = await fetcher("https://api.clashofclans.com/v1" + path, {
      headers: { Authorization: "Bearer " + token, Accept: "application/json" },
      cache: "no-store", redirect: "error", signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(response.status === 404 ? "not_found" : response.status === 429 ? "busy" : "unavailable");
    return response.json();
  };
  return async (kind: StudioKind, tag: string, token: string): Promise<StudioData> => {
    if (!isStudioKind(kind) || normalizeStudioTag(tag) !== tag) throw new Error("invalid");
    if (!token) throw new Error("unavailable");
    const key = kind + ":" + tag, existing = cache.get(key);
    if (existing && existing.until > now()) return existing.data;
    const pending = flight.get(key);
    if (pending) return pending;
    starts = starts.filter(t => t > now() - 60000);
    if (starts.length >= 25 || active >= 3) throw new Error("busy");
    starts.push(now()); active++;
    const promise = (async () => {
      const raw = await fetchPublic("/" + (kind === "clan" ? "clans" : "players") + "/" + encodeURIComponent(tag), token);
      // Confirm the profile matches before issuing any secondary request.
      const p = obj(raw);
      if (p.tag !== tag) throw new Error("unavailable");
      let ranked: unknown;
      if (kind === "rank" && (p.currentLeagueGroupTag === "#0" || str(obj(p.leagueTier).name)?.toLowerCase() === "legend i")) {
        try { ranked = await fetchPublic("/players/" + encodeURIComponent(tag) + "/battlelog", token); } catch { /* Unavailable. */ }
      } else if (kind === "rank" && typeof p.currentLeagueGroupTag === "string" &&
        /^#[0289PYLQGRJCUV]{3,30}$/.test(p.currentLeagueGroupTag) &&
        typeof p.currentLeagueSeasonId === "number" && Number.isSafeInteger(p.currentLeagueSeasonId)) {
        try {
          ranked = await fetchPublic("/leaguegroup/" + encodeURIComponent(p.currentLeagueGroupTag) + "/" + p.currentLeagueSeasonId + "?playerTag=" + encodeURIComponent(tag), token);
        } catch { /* Profile remains valid; unavailable logs are explicitly null. */ }
      }
      const data = projectStudioData(kind, tag, raw, ranked);
      if (cache.size >= 256) cache.delete(cache.keys().next().value!);
      cache.set(key, { data, until: now() + 60000 });
      return data;
    })();
    flight.set(key, promise);
    try { return await promise; } finally { active--; flight.delete(key); }
  };
}
