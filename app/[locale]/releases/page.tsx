/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * app/[locale]/releases/page.tsx
 *
 * Responsabilidade:
 * Apresentar publicamente o histórico de versões,
 * atualizações e roadmap do Kings of Doom Command Center.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 26/12/2026
 * ==========================================================
 */

import { UiText } from "@/components/ui/UiText";
import type { Metadata } from "next";
import { useLocale } from "next-intl";
import { localizeUi } from "@/i18n/ui-copy";

import {
  releases,
  roadmap,
  type ReleaseChangeType,
  type RoadmapStatus,
} from "@/config/releases";

/**
 * Metadados utilizados pelo navegador e pelos mecanismos
 * de busca.
 */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: localizeUi("Atualizações do Kings of Doom Command Center", locale),
    description: localizeUi("Histórico de versões e roadmap do Kings of Doom Command Center.", locale),
  };
}

/**
 * Formata a data da versão seguindo a convenção brasileira.
 */

/**
 * Define os textos e as classes visuais de cada categoria
 * de alteração.
 */
const changeTypeConfiguration: Record<
  ReleaseChangeType,
  {
    label: string;
    className: string;
  }
> = {
  feature: {
    label: "Novidade",
    className: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  },

  improvement: {
    label: "Melhoria",
    className: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  },

  fix: {
    label: "Correção",
    className: "border-red-400/30 bg-red-400/10 text-red-300",
  },

  technical: {
    label: "Técnico",
    className: "border-violet-400/30 bg-violet-400/10 text-violet-300",
  },
};

/**
 * Define os textos e as classes visuais de cada status
 * disponível no roadmap.
 */
const roadmapStatusConfiguration: Record<
  RoadmapStatus,
  {
    label: string;
    className: string;
  }
> = {
  "in-development": {
    label: "Em desenvolvimento",
    className: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  },

  next: {
    label: "Próximo",
    className: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  },

  planned: {
    label: "Planejado",
    className: "border-violet-400/30 bg-violet-400/10 text-violet-300",
  },

  future: {
    label: "Futuro",
    className: "border-slate-400/30 bg-slate-400/10 text-slate-300",
  },
};

/**
 * Renderiza a página pública de histórico de versões e
 * planejamento futuro do portal.
 */
export default function ReleasesPage() {
  const locale = useLocale();
  const dateFormatter = new Intl.DateTimeFormat(locale, {
    day: "2-digit", month: "long", year: "numeric", timeZone: "UTC",
  });
  return (
    <main className="min-h-screen bg-slate-950">
      {/*
       * Cabeçalho principal da página.
       */}
      <section data-kod-reveal data-kod-ambient className="border-b border-slate-800 bg-slate-950/80">
        <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-400">
            Kings of Doom
          </p>

          <h1 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-5xl">
            <UiText value="Atualizações" />
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">
            <UiText value="Acompanhe a evolução do Command Center, conheça as novas funcionalidades e veja as próximas etapas planejadas para o portal." />
          </p>
        </div>
      </section>

      {/*
       * Linha do tempo das versões publicadas.
       */}
      <section className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-400">
            <UiText value="Histórico" />
          </p>

          <h2 className="mt-2 text-3xl font-black tracking-tight text-white">
            <UiText value="Release Notes" />
          </h2>

          <p className="mt-3 max-w-2xl leading-7 text-slate-400">
            <UiText value="Confira as funcionalidades, melhorias e mudanças técnicas adicionadas em cada versão do Command Center." />
          </p>
        </div>

        <div className="space-y-8">
          {releases.map((release) => {
            /**
             * A data utiliza meio-dia para evitar mudanças
             * indesejadas causadas por diferenças de fuso.
             */
            const formattedDate = dateFormatter.format(
              new Date(`${release.date}T12:00:00Z`),
            );

            return (
              <article
                key={release.version}
                data-kod-reveal
                data-kod-spotlight
                className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70 shadow-xl shadow-black/10"
              >
                {/*
                 * Destaque superior aplicado somente à versão
                 * atualmente publicada.
                 */}
                {release.current && (
                  <div className="h-1 w-full bg-gradient-to-r from-amber-500 via-yellow-300 to-amber-500" />
                )}

                <div className="p-6 sm:p-8">
                  <header className="flex flex-col justify-between gap-5 border-b border-slate-800 pb-6 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-sm font-bold text-amber-300">
                          v{release.version}
                        </span>

                        {release.current && (
                          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
                            <UiText value="Versão atual" />
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
                        <UiText value={release.title} />
                      </h3>

                      <p className="mt-3 max-w-2xl leading-7 text-slate-400">
                        <UiText value={release.summary} />
                        {locale !== "pt-BR" && localizeUi(release.summary, locale) === release.summary && (
                          <span className="block mt-2 text-xs text-slate-500"><UiText value="Arquivo original em português" /></span>
                        )}
                      </p>
                    </div>

                    <time
                      dateTime={release.date}
                      className="shrink-0 text-sm font-medium capitalize text-slate-500"
                    >
                      {formattedDate}
                    </time>
                  </header>

                  <div className="mt-6 space-y-4">
                    {release.changes.map((change) => {
                      const typeConfiguration =
                        changeTypeConfiguration[change.type];

                      return (
                        <div
                          key={`${release.version}-${change.title}`}
                          data-kod-spotlight className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4 sm:p-5"
                        >
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                            <span
                              className={`inline-flex w-fit shrink-0 rounded-full border px-2.5 py-1 text-xs font-bold ${typeConfiguration.className}`}
                            >
                              <UiText value={typeConfiguration.label} />
                            </span>

                            <div>
                              <h4 className="font-bold text-slate-100">
                                <UiText value={change.title} />
                              </h4>

                              <p className="mt-1.5 text-sm leading-6 text-slate-400">
                                <UiText value={change.description} />
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/*
       * Roadmap público do projeto.
       */}
      <section
        id="roadmap"
        className="scroll-mt-24 border-t border-slate-800 bg-slate-900/30"
      >
        <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-400">
              <UiText value="Próximas etapas" />
            </p>

            <h2 className="mt-2 text-3xl font-black tracking-tight text-white">
              <UiText value="Roadmap" />
            </h2>

            <p className="mt-3 max-w-2xl leading-7 text-slate-400">
              <UiText value="Conheça as fases planejadas para a evolução do Kings of Doom Command Center." />
            </p>
          </div>

          <div className="space-y-6">
            {roadmap.map((phase) => {
              const statusConfiguration =
                roadmapStatusConfiguration[phase.status];

              return (
                <article
                  key={phase.phase}
                  data-kod-reveal
                  data-kod-spotlight
                  className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70"
                >
                  <div className="border-b border-slate-800 p-6 sm:p-8">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div>
                        <p className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">
                          <UiText value="Fase" /> {phase.phase}
                        </p>

                        <h3 className="mt-2 text-2xl font-bold text-white">
                          <UiText value={phase.title} />
                        </h3>

                        <p className="mt-3 max-w-2xl leading-7 text-slate-400">
                          <UiText value={phase.description} />
                          {locale !== "pt-BR" && localizeUi(phase.description, locale) === phase.description && (
                            <span className="block mt-2 text-xs text-slate-500"><UiText value="Arquivo original em português" /></span>
                          )}
                        </p>
                      </div>

                      <span
                        className={`inline-flex w-fit shrink-0 rounded-full border px-3 py-1.5 text-xs font-bold uppercase tracking-wider ${statusConfiguration.className}`}
                      >
                        <UiText value={statusConfiguration.label} />
                      </span>
                    </div>
                  </div>

                  <div className="grid gap-4 p-6 sm:grid-cols-2 sm:p-8">
                    {phase.items.map((item) => (
                      <div
                        key={`${phase.phase}-${item.title}`}
                        data-kod-spotlight className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4 sm:p-5"
                      >
                        <h4 className="font-bold text-slate-100">
                          <UiText value={item.title} />
                        </h4>

                        <p className="mt-2 text-sm leading-6 text-slate-400">
                          <UiText value={item.description} />
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
