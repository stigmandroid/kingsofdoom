/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * i18n/routing.ts
 *
 * Responsabilidade:
 * Definir a política de roteamento localizado e o idioma padrão.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 25/12/2026
 * ==========================================================
 */

import { defineRouting } from "next-intl/routing";
import { siteLocales } from "./locales";

export const routing = defineRouting({
  locales: [...siteLocales],
  defaultLocale: "pt-BR",

  localePrefix: "always",
  localeDetection: false,
  localeCookie: false,
});
