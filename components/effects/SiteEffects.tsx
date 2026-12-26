/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * components/effects/SiteEffects.tsx
 *
 * Responsabilidade:
 * Controlar os efeitos visuais compartilhados do portal,
 * respeitando o ciclo de vida das rotas e a acessibilidade.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 25/12/2026
 * ==========================================================
 */

"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

import "./effects.css";

type SiteEffectsProps = {
  children: ReactNode;
};

export function SiteEffects({ children }: SiteEffectsProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const root = rootRef.current;

    if (!root) return;

    const motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const pointer = window.matchMedia(
      "(any-hover: hover) and (any-pointer: fine)",
    );

    const revealSelector = "[data-kod-reveal], [data-kod-spotlight], .koda-landing :is(.section-head,.feature,.plan,.lab-carousel,.lab-quick,.integrity .content,.steps)";
    const spotlightSelector = "[data-kod-spotlight], .koda-landing :is(.plan,.feature)";

    const observed = new Set<HTMLElement>();
    const spotlightCards = new Set<HTMLElement>();
    const spotlightLifecycle = new AbortController();

    let observer: IntersectionObserver | null = null;
    let activeSpotlight: HTMLElement | null = null;
    let frame = 0;
    let x = 0;
    let y = 0;

    /**
     * Registra somente elementos explicitamente marcados.
     * O conteúdo permanece visível sem JavaScript.
     */
    function registerReveals() {
      registerSpotlights();
      if (!root || !observer || motion.matches) return;

      for (const element of observed) {
        if (!root.contains(element)) {
          observer.unobserve(element);
          observed.delete(element);
        }
      }

      root.querySelectorAll<HTMLElement>(
        revealSelector,
      ).forEach((element) => {
        if (
          observed.has(element) ||
          element.dataset.kodRevealState
        ) {
          return;
        }



        // Revela cards individualmente, sem ocultar seus ancestrais.
        if (element.querySelector(revealSelector)) {
          element.dataset.kodRevealState = "settled";
          return;
        }

        if (element.closest("details:not([open])") || !element.getClientRects().length) return;

        // Avoid hiding an already visible panel after hydration.
        const rect = element.getBoundingClientRect();
        if (!element.closest("details[data-kod-expand][open]") && rect.top < window.innerHeight && rect.bottom > 0) {
          element.dataset.kodRevealState = "settled";
          return;
        }
        if (rect.bottom <= 0 || rect.width === 0 || rect.height === 0) return;
        element.dataset.kodRevealState = "pending";
        observed.add(element);
        observer?.observe(element);
      });
    }

    function configureMotion() {
      observer?.disconnect();
      observer = null;
      observed.clear();

      root?.querySelectorAll<HTMLElement>(
        revealSelector,
      ).forEach((element) => {
        delete element.dataset.kodRevealState;
      });

      if (
        motion.matches ||
        !("IntersectionObserver" in window)
      ) {
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          let order = 0;
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;

            const element = entry.target as HTMLElement;

            element.style.setProperty("--kod-reveal-delay", `${Math.min(order++, 4) * 70}ms`);
            element.dataset.kodRevealState = "visible";

            observer?.unobserve(element);
            observed.delete(element);
          }
        },
        {
          threshold: 0,
          rootMargin: "0px 0px -24px 0px",
        },
      );

      registerReveals();
    }

    function clearSpotlight() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;

      if (!activeSpotlight) return;

      activeSpotlight.removeAttribute(
        "data-kod-spotlight-active",
      );

      activeSpotlight.style.removeProperty("--kod-mx");
      activeSpotlight.style.removeProperty("--kod-my");

      activeSpotlight = null;
    }

    function updateSpotlight() {
      frame = 0;

      if (!activeSpotlight) return;

      const rect = activeSpotlight.getBoundingClientRect();

      activeSpotlight.style.setProperty(
        "--kod-mx",
        `${x - rect.left}px`,
      );

      activeSpotlight.style.setProperty(
        "--kod-my",
        `${y - rect.top}px`,
      );
    }

    /**
     * Um único listener delegado atende todos os cards.
     * As atualizações são limitadas ao frame do navegador.
     */
    function onPointerMove(event: PointerEvent) {
      if (
        motion.matches ||
        event.pointerType === "touch"
      ) {
        clearSpotlight();
        return;
      }

      const target = event.target;

      const element = target instanceof Element
        ? target.closest<HTMLElement>(spotlightSelector)
        : null;

      if (element && event.currentTarget !== element) return;

      if (!element || !root?.contains(element)) {
        clearSpotlight();
        return;
      }

      if (activeSpotlight !== element) {
        clearSpotlight();

        activeSpotlight = element;

        element.setAttribute(
          "data-kod-spotlight-active",
          "true",
        );
      }

      x = event.clientX;
      y = event.clientY;

      if (!frame) {
        frame = requestAnimationFrame(updateSpotlight);
      }
    }

    function registerSpotlights() {
      if (!root) return;
      for (const card of spotlightCards) {
        if (!root.contains(card)) spotlightCards.delete(card);
      }
      root.querySelectorAll<HTMLElement>(spotlightSelector).forEach(card => {
        if (spotlightCards.has(card)) return;
        spotlightCards.add(card);
        card.addEventListener("pointermove", onPointerMove, { signal: spotlightLifecycle.signal });
        card.addEventListener("pointerleave", () => {
          if (activeSpotlight === card) clearSpotlight();
        }, { signal: spotlightLifecycle.signal });
      });
    }

    function onPreferenceChange() {
      clearSpotlight();
      configureMotion();
    }

    function onDetailsToggle(event: Event) {
      const details = event.target;
      if (!(details instanceof HTMLDetailsElement) || !details.hasAttribute("data-kod-expand")) return;
      details.querySelectorAll<HTMLElement>("[data-kod-reveal]").forEach(element => {
        observer?.unobserve(element);
        observed.delete(element);
        delete element.dataset.kodRevealState;
        element.style.removeProperty("--kod-reveal-delay");
      });
      if (details.open) registerReveals();
      else clearSpotlight();
    }
    root.addEventListener("toggle", onDetailsToggle, true);

    const mutations = new MutationObserver(
      registerReveals,
    );

    configureMotion();

    root.dataset.kodPageReady = "true";

    mutations.observe(root, {
      childList: true,
      subtree: true,
    });

    registerSpotlights();
    root.addEventListener("pointerleave", clearSpotlight);

    motion.addEventListener("change", onPreferenceChange);
    pointer.addEventListener("change", clearSpotlight);

    return () => {
      observer?.disconnect();
      mutations.disconnect();
      root.removeEventListener("toggle", onDetailsToggle, true);
      observed.clear();

      delete root.dataset.kodPageReady;

      clearSpotlight();

      spotlightLifecycle.abort();
      spotlightCards.clear();

      root.removeEventListener(
        "pointerleave",
        clearSpotlight,
      );

      motion.removeEventListener(
        "change",
        onPreferenceChange,
      );

      pointer.removeEventListener(
        "change",
        clearSpotlight,
      );

      root.querySelectorAll<HTMLElement>(
        revealSelector,
      ).forEach((element) => {
        delete element.dataset.kodRevealState;
      });
    };
  }, [pathname]);

  return (
    <div ref={rootRef} className="kod-effects-root">
      {!/^\/[^/]+\/koda\/?$/.test(pathname) && <div className="kod-site-atmosphere" aria-hidden="true">
        <div className="kod-site-aura kod-site-aura-primary" />
        <div className="kod-site-aura kod-site-aura-secondary" />

        {Array.from({ length: 12 }, (_, index) => (
          <span
            key={index}
            className={`kod-site-ember kod-site-ember-${index + 1}`}
          />
        ))}
      </div>}

      {children}
    </div>
  );
}
