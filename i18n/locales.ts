export const siteLocales = ["pt-BR", "en", "es"] as const;
export type SiteLocale = (typeof siteLocales)[number];
