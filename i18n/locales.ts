/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * i18n/locales.ts
 *
 * Responsabilidade:
 * Definir os idiomas suportados e o tipo de locale do portal.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 25/12/2026
 * ==========================================================
 */

export const siteLocales = ["pt-BR", "en", "es"] as const;
export type SiteLocale = (typeof siteLocales)[number];
