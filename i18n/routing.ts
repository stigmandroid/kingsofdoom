import { defineRouting } from "next-intl/routing";
import { siteLocales } from "./locales";

export const routing = defineRouting({
  locales: [...siteLocales],
  defaultLocale: "pt-BR",

  localePrefix: "always",
  localeDetection: false,
  localeCookie: false,
});
