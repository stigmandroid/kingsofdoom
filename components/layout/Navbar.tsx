/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * components/layout/Navbar.tsx
 *
 * Responsabilidade:
 * Renderizar a barra principal de navegação do portal,
 * incluindo identidade visual, links principais, seletor
 * de clãs, acesso Ã  sala de guerra e menu lateral mobile.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 26/12/2026
 * ==========================================================
 */

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useParams, usePathname } from "next/navigation";

import { clans } from "@/config/clans";

import { WhatsAppContactLink } from "../WhatsAppContactLink";

import { ClanSelector } from "./ClanSelector";


/**
 * Representa um item disponível na navegação principal.
 */
type NavigationItem = {
  /**
   * Texto exibido no menu.
   */
  label: string;

  /**
   * Endereço localizado da página.
   */
  href: string;
};

/**
 * Renderiza a barra principal de navegação do portal.
 */
export function Navbar() {
  const t = useTranslations("Navbar");
  const recruitmentUrl = "https://wa.me/556291023517?text=" + encodeURIComponent(t("recruitMessage"));
  /**
   * Controla a abertura do painel lateral em dispositivos
   * móveis e tablets.
   */
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1440px)");
    const close = () => { if (desktop.matches) setIsMobileMenuOpen(false); };
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  /**
   * Recupera os parâmetros dinâmicos presentes na URL.
   */
  const params = useParams();

  /**
   * Recupera o caminho atual para destacar o item ativo.
   */
  const pathname = usePathname();

  /**
   * Preserva o idioma atual em todos os links da Navbar.
   *
   * Caso o locale não esteja disponível, pt-BR será
   * utilizado como idioma padrão.
   */
  const locale = typeof params.locale === "string" ? params.locale : "pt-BR";

  /**
   * Recupera o clã atualmente selecionado.
   *
   * Em páginas que não possuem um slug de clã, como
   * Releases, o K.O.D. será considerado o clã padrão.
   */
  const currentClanSlug =
    typeof params.slug === "string"
      ? params.slug
      : typeof params.clan === "string"
        ? params.clan
        : clans.kod.slug;

  /**
   * Links compartilhados entre a navegação desktop
   * e o menu lateral mobile.
   */
  const navigationItems: NavigationItem[] = [
    {
      label: t("dashboard"),
      href: `/${locale}/clans/${currentClanSlug}`,
    },
    {
      label: t("war"),
      href: `/${locale}/war/${currentClanSlug}`,
    },
    {
      label: t("cwl"),
      href: `/${locale}/cwl/${currentClanSlug}`,
    },
    {
      label: t("events"),
      href: `/${locale}/events/${currentClanSlug}`,
    },
    {
      label: t("members"),
      href: `/${locale}/members/${currentClanSlug}`,
    },
    {
      label: t("releases"),
      href: `/${locale}/releases`,
    },
    {
      label: "KODA",
      href: `/${locale}/koda`,
    },
  ];

  /**
   * Fecha o menu mobile sempre que o usuário navega
   * para uma nova página.
   */
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  /**
   * Permite fechar o menu lateral pressionando Escape.
   */
  useEffect(() => {
    function handleEscapeKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleEscapeKey);

    return () => {
      document.removeEventListener("keydown", handleEscapeKey);
    };
  }, []);

  /**
   * Impede que o conteúdo da página seja movimentado
   * enquanto o menu lateral estiver aberto.
   */
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  /**
   * Verifica se determinado item representa a rota atual.
   *
   * A página é considerada ativa tanto na rota principal
   * quanto em possíveis subpáginas.
   */
  function isNavigationItemActive(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-xl">
        <div className="mx-auto flex min-h-24 w-full max-w-[1600px] items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6 lg:px-8">
          {/*
           * Identidade visual do portal.
           *
           * Em dispositivos móveis apenas o logotipo fica
           * visível, economizando espaço horizontal.
           */}
          <Link
            href={`/${locale}`}
            className="flex shrink-0 items-center gap-3"
            aria-label={t("homeLabel")}
          >
            <Image
              src="/kod-logo.png"
              alt={t("logo")}
              width={64}
              height={64}
              priority
              className="h-14 w-14 object-contain sm:h-16 sm:w-16"
            />

            <div translate="no" className="notranslate hidden flex-col sm:flex">
              <span className="text-xl font-bold tracking-wide text-white sm:text-2xl">
                K.O.D.
              </span>

              <span className="text-xs text-slate-400 sm:text-sm">
                Kings of Doom
              </span>
            </div>
          </Link>

          {/*
           * navegação horizontal utilizada apenas em telas
           * grandes, onde há espaço suficiente para todos
           * os itens.
           */}
          <nav
            aria-label={t("navigationLabel")}
            className="hidden items-center gap-5 text-sm font-medium text-slate-300 min-[1440px]:flex xl:gap-5"
          >
            {navigationItems.map((item) => {
              const isActive = isNavigationItemActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-kod-nav-shine
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "text-amber-400"
                      : "transition-colors duration-200 hover:text-amber-400"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/*
           * Ãrea de ações.
           *
           * No mobile, o recrutamento usa um ícone compacto.
           */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <WhatsAppContactLink
              href={recruitmentUrl}
              label={t("recruit")}
              ariaLabel={t("recruitLabel")}
              navShine
              compact
            />
            <ClanSelector />

            {/*
             * Acesso rápido Ã  sala de guerra exibido somente
             * em telas grandes.
             *
             * No celular esse link estará dentro do menu.
             */}
            <Link
              data-kod-nav-shine
              href={`/${locale}/war/${currentClanSlug}`}
              className="hidden rounded-lg border border-amber-400/40 bg-amber-400/10 px-4 py-2.5 text-sm font-semibold text-amber-300 transition duration-200 hover:border-amber-300 hover:bg-amber-400/20 min-[1440px]:inline-flex"
            >
              {t("warRoom")}
            </Link>

            {/*
             * Botão do menu mobile.
             */}
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen((currentState) => !currentState);
              }}
              aria-label={
                isMobileMenuOpen
                  ? t("closeMenu")
                  : t("openMenu")
              }
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              data-kod-nav-shine
              className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-200 transition duration-200 hover:border-amber-400/50 hover:text-amber-400 min-[1440px]:hidden"
            >
              {isMobileMenuOpen ? (
                /*
                 * Ãcone de fechamento.
                 */
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-6 w-6"
                >
                  <path
                    d="M6 6L18 18M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                /*
                 * Ãcone de menu hambúrguer.
                 */
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-6 w-6"
                >
                  <path
                    d="M4 7H20M4 12H20M4 17H20"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/*
       * Camada escura exibida atrás do painel mobile.
       *
       * Também permite fechar o menu ao tocar fora dele.
       */}
      <button
        type="button"
        aria-label={t("closeMenu")}
        tabIndex={isMobileMenuOpen ? 0 : -1}
        onClick={() => {
          setIsMobileMenuOpen(false);
        }}
        className={`fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm transition-opacity duration-300 min-[1440px]:hidden ${
          isMobileMenuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/*
       * Painel lateral da navegação mobile.
       */}
      <aside
        id="mobile-navigation"
        aria-label={t("mobileMenu")}
        aria-hidden={!isMobileMenuOpen}
        inert={!isMobileMenuOpen}
        className={`fixed right-0 top-0 z-[70] flex h-dvh w-[85%] max-w-sm flex-col border-l border-slate-800 bg-slate-950 shadow-2xl transition-transform duration-300 ease-out min-[1440px]:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/*
         * Cabeçalho do painel lateral.
         */}
        <div className="flex min-h-24 items-center justify-between border-b border-slate-800 px-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-400">
              Command Center
            </p>

            <p className="mt-1 text-lg font-bold text-white">{t("navigation")}</p>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsMobileMenuOpen(false);
            }}
            aria-label={t("closeMenu")}
            data-kod-nav-shine
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-700 text-slate-300 transition hover:border-amber-400/50 hover:text-amber-400"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-6 w-6"
            >
              <path
                d="M6 6L18 18M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
        {/*
         * Links principais do menu mobile.
         */}
        <nav
          aria-label={t("mobileNavigation")}
          className="flex flex-1 flex-col gap-2 overflow-y-auto p-5"
        >
          {navigationItems.map((item) => {
            const isActive = isNavigationItemActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                data-kod-nav-shine
                  aria-current={isActive ? "page" : undefined}
                className={`flex min-h-14 items-center rounded-xl border px-4 text-base font-semibold transition duration-200 ${
                  isActive
                    ? "border-amber-400/40 bg-amber-400/10 text-amber-300"
                    : "border-transparent text-slate-300 hover:border-slate-700 hover:bg-slate-900 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
