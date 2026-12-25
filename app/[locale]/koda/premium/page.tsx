/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * app/[locale]/koda/premium/page.tsx
 *
 * Responsabilidade:
 * Definir a página de apresentação dos planos Premium da KODA.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 25/12/2026
 * ==========================================================
 */

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Planos Premium | KODA",
  robots: { index: false, follow: false },
};

const plans = [
  {
    name: "Jogador Premium",
    price: 7.9,
    description: "Plano individual para jogadores de Clash of Clans.",
  },
  {
    name: "Clã Premium",
    price: 12.9,
    description: "Plano para lideranças que administram o clã com a KODA no WhatsApp.",
    features: [
      "Menções automáticas aos jogadores com WhatsApp vinculado.",
      "Vinculação administrativa em lote pelo comando /config.",
    ],
  },
];

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export default function KodaPremiumPage() {
  if (process.env.NODE_ENV !== "development") {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div data-kod-ambient className="border-b border-amber-400/20 bg-[radial-gradient(ellipse_at_top,_rgba(180,83,9,0.16),_transparent_66%)]">
        <div className="mx-auto max-w-5xl px-5 pb-14 pt-8 sm:px-8 sm:pb-20">
          <Link
            href="/pt-BR/koda"
            className="text-sm font-semibold text-slate-300 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
          >
            ← Voltar para a KODA
          </Link>

          <header data-kod-reveal className="mt-12 max-w-2xl sm:mt-16">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-300">
              Prévia de lançamento
            </p>
            <h1 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-6xl">
              Planos <span className="text-amber-400">KODA Premium</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
              Escolha entre uma assinatura individual e um plano para a liderança do seu clã.
            </p>
          </header>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 sm:gap-5">
            {plans.map((plan) => (
              <article
                key={plan.name}
                data-kod-reveal data-kod-spotlight data-kod-glow className="rounded-2xl border border-amber-400/25 bg-slate-900/90 p-6 sm:p-8"
              >
                <h2 className="text-xl font-bold text-white">{plan.name}</h2>
                <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
                  <span className="text-4xl font-black tracking-tight text-amber-300">
                    {currency.format(plan.price)}
                  </span>
                  <span className="text-sm text-slate-400">/ mês</span>
                </p>
                <p className="mt-4 text-sm leading-6 text-slate-300">
                  {plan.description}
                </p>

                {plan.features && (
                  <ul className="mt-5 list-disc space-y-2 border-t border-slate-700 pt-4 pl-5 text-sm leading-6 text-slate-200 marker:text-amber-400">
                    {plan.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>

          <p className="mt-5 text-sm text-slate-400">
            Inscrições abrem no lançamento.
          </p>
        </div>
      </div>
    </main>
  );
}
