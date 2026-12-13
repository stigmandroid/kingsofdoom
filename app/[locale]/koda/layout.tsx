/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * app/[locale]/koda/layout.tsx
 *
 * Responsabilidade:
 * Fornecer um layout isolado para as páginas públicas
 * relacionadas à KODA, sem utilizar a navegação
 * principal do Kings of Doom Command Center.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 06/09/2026
 *
 * Versão:
 * 0.1.0
 *
 * Status:
 * Desenvolvimento
 * ==========================================================
 */

import type { ReactNode } from "react";

type KodaLayoutProps = {
  children: ReactNode;
};

export default function KodaLayout({ children }: KodaLayoutProps) {
  return <div className="min-h-screen bg-slate-950 text-white">{children}</div>;
}
