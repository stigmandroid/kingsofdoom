/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * app/[locale]/koda/page.tsx
 *
 * Responsabilidade:
 * Carregar conteúdo e demonstrações localizados da página institucional da KODA.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 26/12/2026
 * ==========================================================
 */

import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { KodaLanding } from "@/components/koda/landing/KodaLanding";
import "@/components/koda/landing/landing.css";

type Props = { params: Promise<{ locale: string }> };
const content = {
  "pt-BR": () => import("@/components/koda/landing/pt-BR.json"),
  en: () => import("@/components/koda/landing/en.json"),
  es: () => import("@/components/koda/landing/es.json"),
};
const cardData = {
  "pt-BR": () => import("@/components/koda/landing/cards-pt-BR.json"),
  en: () => import("@/components/koda/landing/cards-en.json"),
  es: () => import("@/components/koda/landing/cards-es.json"),
};
const descriptions = {
  "pt-BR": "KODA: consultas, avisos e organização para jogadores e clãs de Clash of Clans no WhatsApp.",
  en: "KODA: queries, alerts and organization for Clash of Clans players and clans on WhatsApp.",
  es: "KODA: consultas, avisos y organización para jugadores y clanes de Clash of Clans en WhatsApp.",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  return {
    title: "KODA — Kings of Doom Assistant",
    description: descriptions[locale],
    alternates: {
      canonical: "https://kingsofdoom.com/" + locale + "/koda",
      languages: {
        "pt-BR": "https://kingsofdoom.com/pt-BR/koda",
        en: "https://kingsofdoom.com/en/koda",
        es: "https://kingsofdoom.com/es/koda",
        "x-default": "https://kingsofdoom.com/pt-BR/koda",
      },
    },
  };
}

export default async function KodaPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const [page, cards] = await Promise.all([content[locale](), cardData[locale]()]);
  return <KodaLanding key={locale} locale={locale} content={page.default} cards={cards.default} />;
}
