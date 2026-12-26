/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * scripts/test-site-i18n-phase2.mjs
 *
 * Responsabilidade:
 * Validar a localização da interface na segunda fase.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 26/12/2026
 * ==========================================================
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { localizeUi } from "../i18n/ui-copy.ts";
import copy from "../i18n/ui-copy.json" with { type: "json" };

const cases = [
  ["Sala de Guerra", "War Room", "Sala de guerra"],
  ["Guerra atual", "Current war", "Guerra actual"],
  ["Guerra em andamento", "War in progress", "Guerra en curso"],
  ["Ranking geral dos clãs", "Overall clan standings", "Clasificación general de clanes"],
  ["Rodadas e confrontos", "Rounds and matchups", "Rondas y enfrentamientos"],
  ["Raide de Fim de Semana", "Raid Weekend", "Fin de semana de asaltos"],
  ["Membros", "Members", "Miembros"],
  ["Ver perfil", "View profile", "Ver perfil"],
  ["Atenção", "Needs attention", "Atención"],
  ["Atualizações", "Updates", "Novedades"],
  ["Histórico da CWL e perfis dos clãs", "CWL history and clan profiles", "Historial de CWL y perfiles de clanes"],
  ["derrota confirmada · máximo", "confirmed defeat · maximum", "derrota confirmada · máximo"],
];
for (const [pt, en, es] of cases) {
  assert.equal(localizeUi(pt, "pt-BR"), pt);
  assert.equal(localizeUi(pt, "en"), en);
  assert.equal(localizeUi(pt, "es"), es);
}
assert.equal(localizeUi("Capital Gold", "pt-BR"), "Ouro da Capital");
assert.equal(localizeUi("Some unrecognized label", "en"), "Some unrecognized label");
assert.equal(localizeUi("constructor", "pt-BR"), "constructor");
assert.equal(localizeUi("  Guerra   atual ", "en"), "Current war");
assert.equal(localizeUi("jogador", "en"), "player");
assert.equal(localizeUi("jogadores", "es"), "jugadores");
for (const [key, values] of Object.entries(copy)) {
  assert.equal(values.length, 2, key);
  assert(values.every(v => typeof v === "string" && v.trim()), key);
}
const roots = [
  "app/[locale]/war", "app/[locale]/cwl", "app/[locale]/events",
  "app/[locale]/members", "app/[locale]/releases",
  "components/war", "components/cwl", "components/clan", "components/player",
  "components/dashboard", "components/members",
];
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const f = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(f) : f.endsWith(".tsx") ? [f] : [];
  });
}
let count = 0;
for (const f of roots.flatMap(walk)) {
  const source = fs.readFileSync(f, "utf8");
  for (const match of source.matchAll(/<UiText value="([^"]+)"\s*\/>/g)) {
    assert(Object.hasOwn(copy, match[1]), f + ": " + match[1]);
    count++;
  }
}
assert(count >= 250, "localized JSX coverage regressed");
for (const [f, key] of [
  ["app/[locale]/war/[clan]/page.tsx", "Sala de Guerra"],
  ["components/cwl/CwlStandings.tsx", "Ranking geral dos clãs"],
  ["components/cwl/CwlRounds.tsx", "Rodadas e confrontos"],
  ["app/[locale]/events/[clan]/page.tsx", "Raide de Fim de Semana"],
  ["app/[locale]/members/[clan]/page.tsx", "Membros"],
  ["components/clan/MemberCard.tsx", "Liga atual"],
  ["app/[locale]/releases/page.tsx", "Atualizações"],
]) {
  const source = fs.readFileSync(f, "utf8");
  assert(source.includes('<UiText value="' + key + '" />'), f);
}
assert.equal(new Intl.NumberFormat("en").format(1235985), "1,235,985");
assert.equal(new Intl.NumberFormat("pt-BR").format(1235985), "1.235.985");
assert.equal(new Intl.NumberFormat("es").format(1235985), "1.235.985");
const releases = fs.readFileSync("config/releases.ts", "utf8");
const recent = releases.slice(releases.indexOf('version: "1.3.0"'), releases.indexOf('version: "1.0.0"'));
for (const m of recent.matchAll(/(?:title|summary|description):\s*"([^"]+)"/g)) {
  assert(Object.hasOwn(copy, m[1]), "Recent release missing translation: " + m[1]);
}
console.log("SITE_I18N_PHASE2_UI_OK (" + Object.keys(copy).length + " translated entries; " + count + " literal JSX references; recent releases)");
