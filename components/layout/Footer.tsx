/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * components/layout/Footer.tsx
 *
 * Responsabilidade:
 * Exibir o rodapé global do portal.
 *
 * Funcionalidades:
 *
 * - exibir identidade do Command Center;
 * - fornecer acesso às páginas de Releases e Roadmap;
 * - identificar automaticamente a versão pública atual;
 * - manter o ano de copyright atualizado.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 26/12/2026
 *
 * Versão:
 * 0.8.3
 *
 * Status:
 * 🚧 Em desenvolvimento
 * ==========================================================
 */

import { localizeLeague } from "@/i18n/game-terms";
import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { clans } from "@/config/clans";
import { releases } from "@/config/releases";
import { getCwlLeagueAsset } from "@/lib/cwl/cwl-league-assets";
import { getClan } from "@/services/clan.service";

const footerClans = [
  { tag: clans.kod.tag, name: "K.O.D." },
  { tag: clans["kod-rec"].tag, name: "K.O.D.rec" },
];

/**
 * Propriedades recebidas pelo rodapé.
 */
type FooterProps = {
  /**
   * Idioma atual da aplicação.
   */
  locale: string;
};

/**
 * Localiza automaticamente a release marcada
 * como versão atualmente publicada.
 *
 * Isso elimina a necessidade de atualizar
 * manualmente a versão exibida no rodapé.
 */
function getCurrentVersion(): string {
  const currentRelease = releases.find((release) => release.current);

  /**
   * Fallback defensivo.
   *
   * Caso nenhuma release esteja marcada como current,
   * utiliza a primeira release cadastrada.
   */
  return currentRelease?.version ?? releases[0]?.version ?? "0.0.0";
}

/**
 * Renderiza o rodapé global do Command Center.
 */
export async function Footer({ locale }: FooterProps) {
  const t = await getTranslations({ locale, namespace: "Footer" });
  const clanResults = await Promise.allSettled(
    footerClans.map(async ({ tag }) => getClan(tag)),
  );
  const gameLinkLabel = t("openGame");
  const gameLocale = locale === "pt-BR" ? "pt" : locale;
  const currentYear = new Date().getFullYear();

  const currentVersion = getCurrentVersion();

  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-6 sm:gap-6 sm:grid-cols-[1fr_auto] lg:grid-cols-[minmax(0,1.48fr)_minmax(0,1fr)_auto]">
          <div className="col-span-2 lg:col-span-1">
            <p className="font-black text-white">K.O.D. Command Center</p>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
              {t("description")}
            </p>

            <p className="mt-4 text-xs text-slate-600">
              {t("data")}
            </p>
          </div>

          <div className="col-span-2 row-start-2 grid min-w-0 grid-cols-2 gap-3 max-sm:w-full max-sm:justify-items-stretch sm:col-span-1 lg:col-start-2 lg:row-start-1 lg:grid-cols-1 lg:justify-items-start lg:justify-self-center">
            {footerClans.map(({ tag, name }, index) => {
              const result = clanResults[index];
              const clan = result?.status === "fulfilled" ? result.value : undefined;
              const badgeUrl = clan?.badgeUrls?.small;
              const leagueName = clan?.warLeague?.name;
              const leagueAsset = getCwlLeagueAsset(leagueName);
              const href = `https://link.clashofclans.com/${gameLocale}?action=OpenClanProfile&tag=${encodeURIComponent(tag.replace(/^#/, ""))}`;

              return (
                <a
                  key={tag}
                  data-kod-nav-shine
                  href={href}
                  aria-label={`${name} — ${gameLinkLabel}`}
                  className="grid min-h-11 min-w-0 max-sm:w-full grid-cols-[28px_minmax(0,1fr)] items-center gap-x-2 gap-y-1 rounded-lg border border-amber-400/30 bg-slate-900 px-2 py-1.5 transition hover:border-amber-400/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 sm:inline-flex sm:gap-2 sm:py-1"
                >
                  {badgeUrl && (
                    <img src={badgeUrl} alt="" className="col-start-1 row-start-1 h-7 w-7 shrink-0 object-contain" />
                  )}
                  <span className="min-w-0 max-sm:contents">
                    <span className="col-start-2 row-start-1 flex min-w-0 items-baseline gap-1.5 text-xs font-bold text-white justify-between max-sm:text-base">
                      <span>{name}</span>
                      {typeof clan?.members === "number" && (
                        <span className={`shrink-0 whitespace-nowrap text-[11px] font-semibold tabular-nums max-sm:text-xs ${clan.members < 50 ? "text-emerald-300" : "text-amber-300"}`}>
                          {clan.members}/50
                        </span>
                      )}
                    </span>
                    {leagueName && (
                      <span className="col-start-2 row-start-2 block min-w-0 text-[11px] text-slate-300 max-sm:text-sm max-sm:leading-tight">{localizeLeague(leagueName, locale)}</span>
                    )}
                  </span>
                  {leagueAsset && (
                    <Image
                      src={leagueAsset}
                      alt=""
                      width={26}
                      height={26}
                      className="col-start-1 row-start-2 h-auto w-7 shrink-0 justify-self-center object-contain sm:w-[26px]"
                    />
                  )}
                  <span className="col-span-2 row-start-3 shrink-0 text-center text-[11px] font-semibold text-amber-300 max-sm:text-xs sm:border-l sm:border-slate-700 sm:pl-2">
                    {gameLinkLabel} <span aria-hidden="true">↗</span>
                  </span>
                </a>
              );
            })}
          </div>

          <div className="col-span-2 row-start-3 flex flex-col gap-3 sm:col-span-1 sm:col-start-2 sm:row-start-2 sm:items-end lg:col-start-3 lg:row-start-1 lg:self-end max-sm:flex-wrap max-sm:flex-row max-sm:items-center max-sm:justify-start max-sm:gap-3">
            <nav
              aria-label={t("links")}
              className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold"
            >
              <Link
                href={`/${locale}/releases`}
                data-kod-nav-shine className="text-slate-400 transition hover:text-amber-300"
              >
                {t("releases")}
              </Link>

              <a
                href={`/${locale}/releases#roadmap`}
                data-kod-nav-shine className="text-slate-400 transition hover:text-amber-300"
              >
                {t("roadmap")}
              </a>
            </nav>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 sm:justify-end max-sm:min-w-0 max-sm:justify-end max-sm:gap-x-1.5 max-sm:text-right max-sm:text-[10px]">
              <span>v{currentVersion}</span>

              <span aria-hidden="true">•</span>

              <span>© {currentYear} Kings of Doom</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
