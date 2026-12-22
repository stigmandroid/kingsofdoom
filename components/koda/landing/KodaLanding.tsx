"use client";

import { useEffect, useRef } from "react";
import { mountKodaLanding, type LandingContent, type DemoCards } from "./runtime";

export function KodaLanding({ locale, content, cards }: {
  locale: "pt-BR" | "en" | "es";
  content: LandingContent;
  cards: DemoCards;
}) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (root.current) return mountKodaLanding(root.current, locale, content, cards);
  }, [locale, content, cards]);

  // Only static, reviewed project assets are rendered here. Never accept user HTML.
  return <div ref={root} lang={locale} className="koda-landing" dangerouslySetInnerHTML={{ __html: content.html.join("\n") }} />;
}
