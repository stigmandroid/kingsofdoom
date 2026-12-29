/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * scripts/test-site-i18n.mjs
 *
 * Responsabilidade:
 * Validar catálogos e termos localizados.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 29/12/2026
 * ==========================================================
 */

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { siteLocales } from "../i18n/locales.ts";
import { localizeLeague, localizeClanRole, gameTerm } from "../i18n/game-terms.ts";
import { TROPHY_LEAGUE_BASE_SCORE } from "../lib/trophy-league.ts";
import { existsSync } from "node:fs";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const messages = Object.fromEntries(siteLocales.map(l => [l, JSON.parse(read("messages/" + l + ".json"))]));
function flatten(obj, prefix = "") {
  return Object.fromEntries(Object.entries(obj).flatMap(([k, v]) => typeof v === "string"
    ? [[prefix + k, v]] : Object.entries(flatten(v, prefix + k + "."))));
}
const base = flatten(messages["pt-BR"]);
const keys = Object.keys(base).sort();
const params = value => [...new Set([...value.matchAll(/\{([a-zA-Z_][a-zA-Z0-9_]*)(?:\s*[,}])/g)].map(m => m[1]))].sort();
for (const locale of siteLocales) {
  const current = flatten(messages[locale]);
  assert.deepEqual(Object.keys(current).sort(), keys, locale + " dictionary keys");
  for (const key of keys) {
    assert.ok(current[key].trim(), locale + ": " + key);
    assert.deepEqual(params(current[key]), params(base[key]), locale + ": " + key + " interpolation");
  }
}
const files = [
  ["components/layout/Navbar.tsx","Navbar"],
  ["components/layout/ClanSelector.tsx","Navbar"],
  ["components/layout/Footer.tsx","Footer"],
  ["app/[locale]/layout.tsx","Site"],
  ["app/[locale]/clans/[slug]/page.tsx","Navbar"],
  ["components/home/KodaCompetitiveHome.tsx","Home"],
  ["app/[locale]/koda/verify/[token]/page.tsx","CocBotVerification"],
];
for (const [file, ns] of files) {
  for (const match of read(file).matchAll(/\bt\("([^"]+)"/g)) {
    assert.ok(Object.hasOwn(base, ns + "." + match[1]), file + ": missing " + match[1]);
  }
}
assert.match(read("app/layout.tsx"), /lang=\{locale\}/);
assert.match(read("i18n/routing.ts"), /localeDetection: true/);
assert.match(read("i18n/routing.ts"), /defaultLocale: "en"/);
assert.match(read("i18n/routing.ts"), /localeCookie: false/);
assert.match(read("i18n/routing.ts"), /localePrefix: "always"/);
for (const f of ["components/layout/Navbar.tsx", "components/layout/Footer.tsx"]) {
  assert.doesNotMatch(read(f), /LanguageSelector/);
}
assert.equal(existsSync(new URL("../components/layout/LanguageSelector.tsx", import.meta.url)), false);
assert.match(read("app/[locale]/clans/[slug]/page.tsx"), /"x-default"/);
assert.match(read("components/layout/Footer.tsx"), /localizeLeague\(leagueName, locale\)/);
assert.match(read("components/home/KodaCompetitiveHome.tsx"), /localizeLeague\(clan.warLeague.name, locale\)/);
assert.equal(localizeLeague("Champion League II", "pt-BR"), "Liga Campeão II");
assert.equal(localizeLeague("Champion League II", "es"), "Liga de Campeones II");
assert.equal(localizeLeague("Champion League II", "en"), "Champion League II");
assert.equal(localizeLeague("Electro League 33", "pt-BR"), "Liga Elétrica 33");
assert.equal(localizeLeague("Legend League II", "es"), "Liga de Leyendas II");
assert.equal(localizeLeague("Unranked", "pt-BR"), "Não ranqueado");
assert.equal(localizeLeague(undefined, "en"), "No league");
assert.equal(localizeLeague("Future League IV", "pt-BR"), "Future League IV");
assert.equal(localizeLeague("constructor", "es"), "constructor");
for (const name of Object.keys(TROPHY_LEAGUE_BASE_SCORE)) {
  assert.notEqual(localizeLeague(name, "pt-BR"), name);
  assert.notEqual(localizeLeague(name, "es"), name);
  assert.equal(localizeLeague(name, "en"), name);
}
for (const league of ["Bronze","Silver","Gold","Crystal","Master","Champion","Titan","Legend"]) {
  for (const division of ["I","II","III"]) {
    const raw = league + " League " + division;
    assert.ok(localizeLeague(raw, "pt-BR").endsWith(" " + division));
    assert.notEqual(localizeLeague(raw,"es"), raw);
  }
}
assert.equal(localizeClanRole("admin", "en"), "Elder");
assert.equal(localizeClanRole("coLeader", "es"), "Colíder");
assert.equal(gameTerm("raidWeekend", "es"), "Fin de semana de asaltos");
assert.equal(gameTerm("clanGames", "pt-BR"), "Jogos do Clã");
for (const locale of ["pt-BR","es"]) {
  const cards = JSON.parse(read("components/koda/landing/cards-" + locale + ".json"));
  assert.doesNotMatch(cards.clan, /Champion League III/);
  assert.doesNotMatch(cards.arsenal, /Legend League III/);
}
console.log("SITE_I18N_PHASE1_R2_OK (" + keys.length + " aligned messages; URL precedence, browser detection and game terminology)");
