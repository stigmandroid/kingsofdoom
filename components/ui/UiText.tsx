/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * components/ui/UiText.tsx
 *
 * Responsabilidade:
 * Localizar textos e contagens sem acrescentar elementos ao DOM.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 26/12/2026
 * ==========================================================
 */

import { useLocale } from "next-intl";
import type { ReactNode } from "react";
import { localizeUi } from "@/i18n/ui-copy";

/** Shared server/client component; returns text, not extra DOM or altered data. */
export function UiText({ value }: { value: ReactNode }) {
  const locale = useLocale();
  return typeof value === "string" ? localizeUi(value, locale) : value;
}

export function UiCount({ count, one, many }: {count: number; one: string; many: string}) {
  const locale = useLocale();
  return new Intl.NumberFormat(locale).format(count) + " " + localizeUi(count === 1 ? one : many, locale);
}
