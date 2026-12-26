/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * i18n/game-terms.ts
 *
 * Responsabilidade:
 * Localizar termos e nomes de ligas para exibição sem alterar identificadores da API.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 26/12/2026
 * ==========================================================
 */

import type { SiteLocale } from "./locales";

type Localized = Record<SiteLocale, string>;
const localeOf = (locale: string): SiteLocale => locale === "en" || locale === "es" ? locale : "pt-BR";

// Display only. API names remain unchanged for badges, ranking, data and calculations.
const leagueNames: Record<string, [string, string]> = {
  Bronze: ["Liga Bronze", "Liga de Bronce"],
  Silver: ["Liga Prata", "Liga de Plata"],
  Gold: ["Liga Ouro", "Liga de Oro"],
  Crystal: ["Liga Cristal", "Liga de Cristal"],
  Master: ["Liga Mestre", "Liga de Maestros"],
  Champion: ["Liga Campeão", "Liga de Campeones"],
  Titan: ["Liga Titã", "Liga Titán"],
  Legend: ["Liga Lendária", "Liga de Leyendas"],
  Skeleton: ["Liga Esqueleto", "Liga Esqueleto"],
  Barbarian: ["Liga Bárbaro", "Liga Bárbaro"],
  Archer: ["Liga Arqueira", "Liga Arquera"],
  Wizard: ["Liga Mago", "Liga Mago"],
  Valkyrie: ["Liga Valquíria", "Liga Valquiria"],
  Witch: ["Liga Bruxa", "Liga Bruja"],
  Golem: ["Liga Golem", "Liga Gólem"],
  "P.E.K.K.A": ["Liga P.E.K.K.A", "Liga P.E.K.K.A"],
  Dragon: ["Liga Dragão", "Liga Dragón"],
  Electro: ["Liga Elétrica", "Liga Eléctrica"],
};

const terms = {
  noLeague: { "pt-BR": "Sem liga", en: "No league", es: "Sin liga" },
  unranked: { "pt-BR": "Não ranqueado", en: "Unranked", es: "Sin clasificación" },
  raidWeekend: { "pt-BR": "Raides de fim de semana", en: "Raid Weekend", es: "Fin de semana de asaltos" },
  clanGames: { "pt-BR": "Jogos do Clã", en: "Clan Games", es: "Juegos del clan" },
  townHall: { "pt-BR": "Centro da Vila", en: "Town Hall", es: "Ayuntamiento" },
  builderBase: { "pt-BR": "Base do Construtor", en: "Builder Base", es: "Base del constructor" },
  clanCapital: { "pt-BR": "Capital do Clã", en: "Clan Capital", es: "Capital del clan" },
  capitalGold: { "pt-BR": "Ouro da Capital", en: "Capital Gold", es: "Oro de la capital" },
  ranked: { "pt-BR": "Ranqueada", en: "Ranked", es: "Competitivo" },
  leader: { "pt-BR": "Líder", en: "Leader", es: "Líder" },
  coLeader: { "pt-BR": "Colíder", en: "Co-leader", es: "Colíder" },
  admin: { "pt-BR": "Ancião", en: "Elder", es: "Veterano" },
  member: { "pt-BR": "Membro", en: "Member", es: "Miembro" },
} satisfies Record<string, Localized>;

export function gameTerm(key: keyof typeof terms, locale: string): string {
  return terms[key][localeOf(locale)];
}

export function localizeClanRole(role: string, locale: string): string {
  if (role === "leader" || role === "coLeader" || role === "admin" || role === "member") {
    return gameTerm(role, locale);
  }
  return role;
}

export function localizeLeague(name: string | null | undefined, locale: string): string {
  const language = localeOf(locale);
  if (!name?.trim() || /^(no league|sem liga|sin liga)$/i.test(name.trim())) return gameTerm("noLeague", language);
  const raw = name.trim();
  if (/^unranked$/i.test(raw)) return gameTerm("unranked", language);
  if (language === "en") return name;
  const match = /^(Bronze|Silver|Gold|Crystal|Master|Champion|Titan|Legend|Skeleton|Barbarian|Archer|Wizard|Valkyrie|Witch|Golem|P\.E\.K\.K\.A\.?|Dragon|Electro)(?: League)?(?: (I{1,3}|[1-9][0-9]?))?$/i.exec(raw);
  if (!match) return name; // Do not invent a translation for future API names.
  const key = Object.keys(leagueNames).find(k => k.toLowerCase() === match[1].replace(/\.$/, "").toLowerCase());
  if (!key) return name;
  const translated = leagueNames[key][language === "es" ? 1 : 0];
  return match[2] ? translated + " " + match[2].toUpperCase() : translated;
}
