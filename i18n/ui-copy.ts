/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * i18n/ui-copy.ts
 *
 * Responsabilidade:
 * Localizar textos autorais da interface sem traduzir nomes ou identificadores da API.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 26/12/2026
 * ==========================================================
 */

import copy from "./ui-copy.json" with { type: "json" };

// Only pass authored interface copy, never player/clan names or API identifiers.
const catalogue: Record<string, string[]> = copy;
const portuguese: Record<string, string> = {
  "Capital Gold": "Ouro da Capital",
  "Raids": "Raides",
  "Loot por ataque": "Saque por ataque",
  "Loot/ataque": "Saque/ataque",
  "Triple rate": "Taxa de triplas",
  "Event Intelligence": "Inteligência de eventos",
  "Player Intelligence": "Inteligência do jogador",
};
export function localizeUi(value: string, locale: string): string {
  const key = value.trim().replace(/\s+/g, " ");
  if (locale === "pt-BR") return Object.prototype.hasOwnProperty.call(portuguese, key) ? portuguese[key] : value;
  if (locale !== "en" && locale !== "es") return value;
  return Object.prototype.hasOwnProperty.call(catalogue, key) ? catalogue[key][locale === "en" ? 0 : 1] : value;
}
