/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * components/koda/landing/live-card.ts
 *
 * Responsabilidade:
 * Renderizar cards demonstrativos com dados do Studio e textos localizados.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 26/12/2026
 * ==========================================================
 */

import type { StudioData } from "../../../lib/koda/studio-data";

type Locale = "pt-BR" | "en" | "es";
const copy = {
  "pt-BR": {
    title: ["Arsenal", "Clã", "Ranqueada"], source: "Dados da API do Clash of Clans", missing: "Não informado pela API",
    stats: ["Centro de Vila", "Clã", "Liga ranqueada", "Troféus da vila", "Experiência", "Estrelas de guerra", "Nível do clã", "Membros", "Pontos do clã", "Liga de guerra", "Liga da capital", "Localização", "Vitórias em guerras", "Derrotas", "Empates", "Sequência de vitórias", "Temporada (ID)", "Posição global informada"],
    units: ["Heróis", "Tropas, pets e máquinas", "Feitiços", "Equipamentos"], villages: ["Vila principal", "Base do construtor", "Vila não informada"],
    member: "Membros do clã", attack: "Ataques observados", defense: "Defesas observadas", points: "Pontos registrados", weekly: "Registros da temporada retornados pela API", legend: "Lenda I · registros recentes (o histórico pode estar incompleto)", empty: "Nenhum registro retornado", noLogs: "Histórico indisponível; não significa zero ataques.", last: "Registros exibidos", partial: "Dados conforme a última consulta; não são garantias de cobertura completa.", level: "Nível"
  },
  en: {
    title: ["Arsenal", "Clan", "Ranked"], source: "Clash of Clans API data", missing: "Not provided by the API",
    stats: ["Town Hall", "Clan", "Ranked league", "Home Village trophies", "Experience", "War stars", "Clan level", "Members", "Clan points", "War league", "Capital league", "Location", "War wins", "Losses", "Ties", "Win streak", "Season ID", "Reported global rank"],
    units: ["Heroes", "Troops, pets and siege machines", "Spells", "Equipment"], villages: ["Home Village", "Builder Base", "Village not reported"],
    member: "Clan members", attack: "Observed attacks", defense: "Observed defenses", points: "Recorded points", weekly: "Season records returned by the API", legend: "Legend I · recent records (history may be incomplete)", empty: "No records returned", noLogs: "History unavailable; this does not mean zero attacks.", last: "Records shown", partial: "Data as of the last query; complete coverage is not guaranteed.", level: "Level"
  },
  es: {
    title: ["Arsenal", "Clan", "Clasificatorias"], source: "Datos de la API de Clash of Clans", missing: "No informado por la API",
    stats: ["Ayuntamiento", "Clan", "Liga clasificatoria", "Trofeos de la aldea", "Experiencia", "Estrellas de guerra", "Nivel del clan", "Miembros", "Puntos del clan", "Liga de guerra", "Liga de capital", "Ubicación", "Victorias de guerra", "Derrotas", "Empates", "Racha de victorias", "ID de temporada", "Posición global informada"],
    units: ["Héroes", "Tropas, mascotas y máquinas", "Hechizos", "Equipamiento"], villages: ["Aldea principal", "Base del constructor", "Aldea no informada"],
    member: "Miembros del clan", attack: "Ataques observados", defense: "Defensas observadas", points: "Puntos registrados", weekly: "Registros de temporada devueltos por la API", legend: "Leyenda I · registros recientes (historial posiblemente incompleto)", empty: "No se devolvieron registros", noLogs: "Historial no disponible; no significa cero ataques.", last: "Registros mostrados", partial: "Datos de la última consulta; no se garantiza la cobertura completa.", level: "Nivel"
  },
};
const statKeys = ["townHall", "clan", "league", "trophies", "expLevel", "warStars", "clanLevel", "members", "clanPoints", "warLeague", "capitalLeague", "location", "warWins", "warLosses", "warTies", "warWinStreak", "season", "globalRank"];
const unitKeys = ["heroes", "troops", "spells", "heroEquipment"];
const esc = (value: unknown) => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
export function renderLiveCard(data: StudioData, locale: Locale, themeCss: string): string {
  const l = copy[locale];
  const fmt = (value: string | number | null | undefined) => value == null ? "—" : typeof value === "number" ? new Intl.NumberFormat(locale).format(value) : esc(value);
  // Only trusted palette CSS is passed in; import just the custom properties, not fixed 1600px sample layout.
  const vars = themeCss.match(/:root\{[^}]*\}/)?.[0] || "";
  const stats = statKeys.filter(key => key in data.stats).map(key => '<div class="stat"><small>' + l.stats[statKeys.indexOf(key)] + '</small><b>' + fmt(data.stats[key]) + '</b></div>').join("");
  let body = "";
  if (data.kind === "arsenal") {
    body = unitKeys.map((key, i) => {
      const list = data.units?.[key];
      return '<section><h2>' + l.units[i] + '</h2>' + (!list ? '<p>' + l.missing + '</p>' : !list.length ? '<p>' + l.empty + '</p>' :
        ["home", "builderBase", "other"].map((v, j) => {
          const rows = list.filter(u => v === "other" ? !["home", "builderBase"].includes(u.village) : u.village === v);
          return rows.length ? '<h3>' + l.villages[j] + '</h3><div class="tiles">' + rows.map(u => '<div class="tile"><b>' + esc(u.name) + '</b><span>' + fmt(u.level) + (u.maxLevel !== null ? ' / ' + fmt(u.maxLevel) : '') + '</span></div>').join("") + '</div>' : "";
        }).join("")) + '</section>';
    }).join("");
  } else if (data.kind === "clan") {
    body = '<section><h2>' + l.member + '</h2>' + (data.members?.length ? data.members.map(m => '<div class="line"><div><b>' + esc(m.name) + '</b><small>' + esc(m.tag) + '</small></div><span>' + l.stats[0] + ' ' + fmt(m.townHall) + ' · 🏆 ' + fmt(m.trophies) + '</span></div>').join("") : '<p>' + (data.members ? l.empty : l.missing) + '</p>') + '</section>';
  } else if (data.battles) {
    const b = data.battles;
    body = '<section><h2>' + (b.source === "legendRecent" ? l.legend : l.weekly) + '</h2>' +
      ([["attacks", l.attack], ["defenses", l.defense]] as const).map(([key, label]) => {
        const entries = b[key];
        if (!entries) return '<h3>' + label + '</h3><p>' + l.noLogs + '</p>';
        const points = entries.length && entries.every(x => x.points !== null) ? entries.reduce((sum, x) => sum + x.points!, 0) : null;
        return '<h3>' + label + ': ' + fmt(entries.length) + '</h3>' + (points !== null ? '<p>' + l.points + ': ' + fmt(points) + '</p>' : '') +
          (entries.length ? '<p>' + l.last + ' (' + Math.min(entries.length, 30) + ')</p>' + entries.slice(0, 30).map(x => '<div class="line"><b>★ ' + fmt(x.stars) + ' / 3</b><span>' + fmt(x.destruction) + '%</span><span>' + (x.points === null ? '—' : fmt(x.points) + ' PTS') + '</span></div>').join("") : '<p>' + l.empty + '</p>');
      }).join("") + '</section>';
  }
  return '<!doctype html><html lang="' + locale + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>' +
    '*{box-sizing:border-box}html,body{margin:0;background:transparent;font-family:Arial,sans-serif}main{padding:12px;color:var(--koda-selected-text,#F8FAFC);background:linear-gradient(160deg,var(--koda-bg-mid,#071321),var(--koda-bg-deep,#020617));overflow-wrap:anywhere}header,section{border:1px solid var(--koda-gold-border,#B6954A66);border-radius:12px;background:linear-gradient(135deg,var(--koda-panel-top,#172338),var(--koda-panel-bottom,#071321));padding:14px;margin-bottom:12px}header{border-top:3px solid var(--koda-selected-accent,#FACC15)}h1{font-size:clamp(22px,5vw,38px);margin:8px 0}h2{font-size:17px;margin:0 0 10px;color:var(--koda-selected-accent,#FACC15)}h3{font-size:14px;margin:14px 0 8px}small,p{font-size:12px;line-height:1.45}small{display:block}p{margin:8px 0}.eyebrow{font-size:11px;text-transform:uppercase;color:var(--koda-selected-accent,#FACC15);font-weight:800;letter-spacing:.12em}.grid,.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(125px,100%),1fr));gap:7px;margin:12px 0}.stat,.tile,.line{border:1px solid var(--koda-gold-border,#FFFFFF24);background:var(--koda-bg-mid,#101b2b);border-radius:8px;padding:9px;min-width:0}.stat b{display:block;font-size:18px;margin-top:5px}.tile{font-size:12px;display:flex;flex-direction:column;gap:6px;justify-content:space-between}.tile span{color:var(--koda-selected-accent,#FACC15);font-weight:bold}.line{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:5px;font-size:12px}.footer{text-align:center;font-size:12px;color:var(--koda-selected-accent,#FACC15);padding:8px}.information{font-size:11px;margin:10px 0}' + vars +
    '</style></head><body><main><header><div class="eyebrow">KODA · ' + l.title[["arsenal","clan","rank"].indexOf(data.kind)] + '</div><h1>' + esc(data.name) + '</h1><small>' + esc(data.tag) + ' · ' + l.source + '</small><div class="grid">' + stats + '</div></header>' + body + '<p class="information">' + l.partial + ' · ' + esc(new Date(data.fetchedAt).toLocaleString(locale)) + '</p><footer class="footer"><strong>KODA · Kings of Doom Assistant</strong></footer></main></body></html>';
}
