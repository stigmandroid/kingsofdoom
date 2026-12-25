/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * components/koda/landing/runtime.ts
 *
 * Responsabilidade:
 * Gerenciar interações, demonstrações e efeitos da página institucional da KODA.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 25/12/2026
 * ==========================================================
 */

import themes from "./themes.json";

type Locale = "pt-BR" | "en" | "es";
type Kind = "rank" | "arsenal" | "clan";
type Mode = "player" | "config" | "cards" | "customize";
export type LandingContent = { html: string[]; groups: Record<string, string>; commands: string[][] };
export type DemoCards = Record<Kind, string>;

const labels = {
  "pt-BR": {
    copy: "Copiar", copied: "Copiado!", copyCommand: "Copiar comando", manual: "Selecione e copie o comando manualmente:", count: "comandos",
    play: "Reproduzir apresentação", pause: "Pausar apresentação",
    player: ["Painel pessoal · /jogador", "Explore o painel de organização de contas e lembretes. Dados fictícios."],
    config: ["Configurações do grupo · /config", "Explore o painel de configuração do grupo. Dados fictícios."],
    cards: ["Cards gratuitos", "Experimente os modelos de /arsenal, /clan e /rank da KODA."],
    customize: ["Personalização de cards · Clã Premium", "Escolha um card, teste paletas e personalize a marca-d’água."],
    sample: "Exemplo fictício", status: "Informe uma TAG para consultar dados reais ou veja o exemplo fictício.",
    notes: { rank: "Layout original com dados fictícios.", arsenal: "Layout original com níveis fictícios; alguns ícones não estão disponíveis na demonstração.", clan: "Layout original com dados fictícios; brasão e imagens podem estar ausentes." },
    clanTag: "Para /clan, informe a TAG do clã.", accountTag: "Informe a TAG da conta para a consulta.",
    invalid: "Informe uma TAG válida.", received: "Consultando a API do Clash of Clans…", example: "Exibindo o exemplo fictício, sem consultar a API.",
  },
  en: {
    copy: "Copy", copied: "Copied!", copyCommand: "Copy command", manual: "Select and copy the command manually:", count: "commands",
    play: "Play slideshow", pause: "Pause slideshow",
    player: ["Personal panel · /jogador", "Explore account organization and reminder settings. Fictional data."],
    config: ["Group settings · /config", "Explore group configuration. Fictional data."],
    cards: ["Free cards", "Try KODA's /arsenal, /clan and /rank examples."],
    customize: ["Card customization · Clan Premium", "Choose a card, try palettes and customize the watermark."],
    sample: "Fictional example", status: "Enter a TAG to query real data or view the fictional example.",
    notes: { rank: "Original layout with fictional data.", arsenal: "Original layout with fictional levels; some icons are unavailable in the demo.", clan: "Original layout with fictional data; badges and images may be absent." },
    clanTag: "For /clan, enter the clan TAG.", accountTag: "Enter the account TAG for the query.",
    invalid: "Enter a valid TAG.", received: "Querying the Clash of Clans API…", example: "Showing the fictional example without querying the API.",
  },
  es: {
    copy: "Copiar", copied: "¡Copiado!", copyCommand: "Copiar comando", manual: "Selecciona y copia el comando manualmente:", count: "comandos",
    play: "Reproducir presentación", pause: "Pausar presentación",
    player: ["Panel personal · /jogador", "Explora la organización de cuentas y recordatorios. Datos ficticios."],
    config: ["Configuración del grupo · /config", "Explora la configuración del grupo. Datos ficticios."],
    cards: ["Tarjetas gratuitas", "Prueba los ejemplos /arsenal, /clan y /rank de KODA."],
    customize: ["Personalización de tarjetas · Clan Premium", "Elige una tarjeta, prueba paletas y personaliza la marca de agua."],
    sample: "Ejemplo ficticio", status: "Introduce una TAG para consultar datos reales o ver el ejemplo ficticio.",
    notes: { rank: "Formato original con datos ficticios.", arsenal: "Formato original con niveles ficticios; algunos iconos no están disponibles en la demo.", clan: "Formato original con datos ficticios; escudos e imágenes pueden estar ausentes." },
    clanTag: "Para /clan, introduce la TAG del clan.", accountTag: "Introduce la TAG de la cuenta para la consulta.",
    invalid: "Introduce una TAG válida.", received: "Consultando la API de Clash of Clans…", example: "Mostrando el ejemplo ficticio sin consultar la API.",
  },
};

const liveLabels = {
  "pt-BR": { live: "Dados reais · API", invalidWatermark: "Informe um texto válido para a marca-d’água.", note: "PNG original da KODA · dados públicos. O card mantém o idioma do renderizador.", success: "Consulta concluída.", missing: "TAG não encontrada.", busy: "Limite de consultas atingido. Tente novamente em instantes.", unavailable: "Consulta indisponível. Tente novamente ou escolha Ver exemplo.", loading: "Gerando card…", noBattles: "Nenhuma batalha ranqueada registrada.", changed: "Personalização alterada. Clique em Gerar card para atualizar a imagem." },
  en: { live: "Real data · API", invalidWatermark: "Enter valid watermark text.", note: "Original KODA PNG · public data. The card uses the renderer’s language.", success: "Query complete.", missing: "TAG not found.", busy: "Query limit reached. Try again shortly.", unavailable: "Query unavailable. Try again or select View example.", loading: "Generating card…", noBattles: "No ranked battles recorded.", changed: "Customization changed. Select Generate card to update the image." },
  es: { live: "Datos reales · API", invalidWatermark: "Introduce un texto válido para la marca de agua.", note: "PNG original de KODA · datos públicos. La tarjeta conserva el idioma del renderizador.", success: "Consulta completada.", missing: "TAG no encontrada.", busy: "Límite de consultas alcanzado. Inténtalo de nuevo en breve.", unavailable: "Consulta no disponible. Inténtalo de nuevo o elige Ver ejemplo.", loading: "Generando tarjeta…", noBattles: "No hay batallas clasificatorias registradas.", changed: "Personalización modificada. Pulsa Generar tarjeta para actualizar la imagen." },
};

export function mountKodaLanding(root: HTMLElement, locale: Locale, content: LandingContent, cards: DemoCards) {
  const l = labels[locale];
  const lifecycle = new AbortController();
  const signal = lifecycle.signal;
  const $ = <T extends HTMLElement = HTMLElement>(selector: string): T => {
    const el = root.querySelector<T>(selector);
    if (!el) throw new Error("Missing KODA landing element: " + selector);
    return el;
  };
  const $$ = <T extends HTMLElement = HTMLElement>(selector: string) => Array.from(root.querySelectorAll<T>(selector));
  const listen = (target: EventTarget, type: string, handler: EventListener) => target.addEventListener(type, handler, { signal });
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let observer: IntersectionObserver | undefined;
  let interval: ReturnType<typeof setInterval> | undefined;
  let copyTimer: ReturnType<typeof setTimeout> | undefined;
  let savedOverflow: string | null = null;

  if (!reduced.matches && matchMedia("(pointer:fine)").matches) {
    $$(".plan,.feature").forEach(card => listen(card, "pointermove", event => {
      const e = event as PointerEvent;
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - bounds.left + "px");
      card.style.setProperty("--my", e.clientY - bounds.top + "px");
    }));
  }
  if (!reduced.matches && "IntersectionObserver" in window) {
    observer = new IntersectionObserver(items => items.forEach(item => {
      if (item.isIntersecting) {
        item.target.classList.add("is-visible");
        observer?.unobserve(item.target);
      }
    }), { threshold: .08 });
    $$(".section-head,.feature,.plan,.lab-carousel,.lab-quick,.integrity .content,.steps").forEach(el => {
      el.classList.add("reveal-pending");
      observer?.observe(el);
    });
  }

  // Search and categories. Text is assigned with textContent, never interpolated markup.
  const filters = $("#filters"), list = $("#cmds"), query = $<HTMLInputElement>("#query");
  let category = "todos";
  const normalize = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const renderCommands = () => {
    list.replaceChildren();
    let total = 0;
    for (const [group, command, description, badge] of content.commands) {
      if ((category !== "todos" && category !== group) || !normalize([content.groups[group], command, description, badge].join(" ")).includes(normalize(query.value))) continue;
      total++;
      const article = document.createElement("article");
      article.className = "cmd";
      const body = document.createElement("div"), code = document.createElement("code"), p = document.createElement("p"), tag = document.createElement("span"), button = document.createElement("button");
      code.textContent = command;
      tag.className = "pill" + (badge.includes("Premium") ? " gold" : "");
      tag.textContent = badge;
      p.textContent = description;
      body.append(code, tag, p);
      button.className = "copy";
      button.type = "button";
      button.textContent = l.copy;
      button.setAttribute("aria-label", l.copyCommand + " " + command);
      button.dataset.copy = command;
      article.append(body, button);
      list.append(article);
    }
    $("#count").textContent = total + " / " + content.commands.length + " " + l.count;
    $("#empty").hidden = total !== 0;
    $$("[data-cat]").forEach(b => {
      b.classList.toggle("active", b.dataset.cat === category);
      b.setAttribute("aria-pressed", String(b.dataset.cat === category));
    });
  };
  filters.replaceChildren();
  for (const [key, label] of Object.entries(content.groups)) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter";
    button.dataset.cat = key;
    button.textContent = label;
    filters.append(button);
  }
  listen(filters, "click", event => {
    const button = (event.target as Element).closest<HTMLButtonElement>("[data-cat]");
    if (button?.dataset.cat) { category = button.dataset.cat; renderCommands(); }
  });
  listen(query, "input", renderCommands);
  $$("[data-jump]").forEach(el => listen(el, "click", () => { category = el.dataset.jump || "todos"; query.value = ""; renderCommands(); }));
  listen(list, "click", async event => {
    const button = (event.target as Element).closest<HTMLButtonElement>("[data-copy]");
    if (!button?.dataset.copy) return;
    const command = button.dataset.copy;
    try {
      const basic = command.split(" (")[0];
      await navigator.clipboard.writeText(basic);
      if (signal.aborted) return;
      $("#feedback").textContent = l.copied + " " + basic;
      button.textContent = l.copied;
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => { button.textContent = l.copy; }, 1400);
    } catch {
      if (!signal.aborted) $("#feedback").textContent = l.manual + " " + command;
    }
  });
  renderCommands();

  const ranked = $$<HTMLButtonElement>("[data-ranked-card]");
  ranked.forEach(card => listen(card, "click", () => ranked.forEach(other => {
    const front = other === card;
    other.classList.toggle("legend-card-front", front);
    other.classList.toggle("legend-card-back", !front);
    other.setAttribute("aria-pressed", String(front));
  })));

  const carousel = $(".lab-carousel"), slides = $$(".lab-slide"), dots = $$("[data-slide-select]");
  const pause = $<HTMLButtonElement>("#lab-pause"), dialog = $<HTMLDialogElement>("#koda-demo");
  let slide = 0, paused = reduced.matches, hover = false, focused = false;
  const showSlide = (index: number) => {
    slide = (index + slides.length) % slides.length;
    slides.forEach((el, i) => {
      el.setAttribute("aria-hidden", String(i !== slide));
      el.inert = i !== slide;
      el.classList.toggle("is-current", i === slide);
    });
    dots.forEach((dot, i) => i === slide ? dot.setAttribute("aria-current", "true") : dot.removeAttribute("aria-current"));
    $("#lab-count").textContent = (slide + 1) + " / " + slides.length;
  };
  const updatePause = () => { pause.textContent = paused ? "▶" : "Ⅱ"; pause.setAttribute("aria-label", paused ? l.play : l.pause); };
  const restart = () => {
    clearInterval(interval);
    if (!paused && !hover && !focused && !document.hidden && !dialog.open) interval = setInterval(() => showSlide(slide + 1), 6500);
  };
  const go = (index: number) => { showSlide(index); restart(); };
  listen($("#lab-prev"), "click", () => go(slide - 1));
  listen($("#lab-next"), "click", () => go(slide + 1));
  dots.forEach(dot => listen(dot, "click", () => go(Number(dot.dataset.slideSelect))));
  listen(pause, "click", () => { paused = !paused; updatePause(); restart(); });
  // Horizontal touch swipes change slides without intercepting vertical scrolling.
  let touchStart: { x: number; y: number } | null = null;
  listen(carousel, "touchstart", event => {
    const e = event as TouchEvent;
    touchStart = e.touches.length === 1 && (e.target as Element).closest(".lab-slide")
      ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
  });
  listen(carousel, "touchcancel", () => { touchStart = null; });
  listen(carousel, "touchend", event => {
    const e = event as TouchEvent, start = touchStart;
    touchStart = null;
    if (!start || e.touches.length || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - start.x, dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) >= 55 && Math.abs(dx) > Math.abs(dy) * 1.5) go(slide + (dx < 0 ? 1 : -1));
  });
  listen(carousel, "mouseenter", () => { hover = true; restart(); });
  listen(carousel, "mouseleave", () => { hover = false; restart(); });
  listen(carousel, "focusin", () => { focused = true; restart(); });
  listen(carousel, "focusout", event => { if (!carousel.contains((event as FocusEvent).relatedTarget as Node | null)) { focused = false; restart(); } });
  listen(carousel, "keydown", event => {
    const e = event as KeyboardEvent;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(slide + (e.key === "ArrowRight" ? 1 : -1)); }
  });
  listen(document, "visibilitychange", restart);
  listen(reduced, "change", () => { if (reduced.matches) paused = true; updatePause(); restart(); });
  showSlide(0);
  updatePause();

  // Cards are sandboxed. Only the parent calls the same-origin read-only endpoint.
  const frame = $<HTMLIFrameElement>("#actual-card");
  const type = $<HTMLSelectElement>("#studio-kind");
  const palette = $<HTMLSelectElement>("#studio-palette");
  const watermark = $<HTMLSelectElement>("#demo-watermark");
  const watermarkText = $<HTMLInputElement>("#demo-watermark-text");
  const configFrame = $<HTMLIFrameElement>('[data-view="config"] iframe');
  const studioActions = $("#studio-card-actions");
  const accountTag = $<HTMLInputElement>("#account-tag"), clanTag = $<HTMLInputElement>("#clan-tag");
  const status = $("#query-status");
  const generate = $<HTMLButtonElement>("#generate-card");
  const generateText = generate.textContent || "";
  const ll = liveLabels[locale];
  const liveImage = $<HTMLImageElement>("#live-card");
  let live: string | null = null;
  const clearLive = () => { if (live) URL.revokeObjectURL(live); live = null; liveImage.removeAttribute("src"); liveImage.hidden = true; };
  let view: "sample" | "live" | "empty" = "sample";
  let request: AbortController | null = null;
  const cancelQuery = () => {
    request?.abort(); request = null;
    generate.disabled = false; generate.textContent = generateText;
  };
  const themeMap = themes as Record<string, Record<string, string>>;
  let mode: Mode = "player";
  let lastFocus: HTMLElement | null = null;
  const tagState = { cards: { account: "", clan: "", kind: "arsenal" }, customize: { account: "", clan: "", kind: "arsenal" } };
  const remember = () => { if (mode === "cards" || mode === "customize") tagState[mode] = { account: accountTag.value, clan: clanTag.value, kind: type.value }; };
  const escape = (s: string) => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] || c);
  const renderCard = () => {
    const kind = type.value as Kind;
    if (!cards[kind]) return;
    const renderer = { rank: "ranked", arsenal: "account", clan: "clan" }[kind];
    const preset = mode === "customize" ? palette.value : "original";
    const css = preset === "original" ? "" : themeMap[renderer]?.[preset] || "";
    frame.hidden = view !== "sample";
    liveImage.hidden = view !== "live" || !live;
    $("#card-source").hidden = view === "empty";
    $("#card-note").hidden = view === "empty";
    $("#tag-instruction").textContent = kind === "clan" ? l.clanTag : l.accountTag;
    accountTag.closest("label")!.hidden = kind === "clan";
    clanTag.closest("label")!.hidden = kind !== "clan";
    $("#studio-palette-name").textContent = mode === "customize" ? palette.selectedOptions[0].textContent : "Original KODA";
    $$(".swatch").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.palette === preset)));
    if (view === "empty") { frame.removeAttribute("srcdoc"); return; }
    if (view === "live" && live) {
      frame.removeAttribute("srcdoc");
      liveImage.src = live;
      $("#card-source").textContent = ll.live;
      $("#card-note").textContent = ll.note;
      return;
    }
    let markup = cards[kind];
    if (mode === "customize" && watermark.value === "hidden") markup = markup.replace(/<footer class="footer">[\s\S]*?<\/footer>/, "");
    else if (mode === "customize" && watermark.value === "custom") markup = markup.replace(/<footer class="footer">[\s\S]*?<\/footer>/, () => '<footer class="footer"><strong>' + escape(watermarkText.value.trim() || "Reino Rubro") + "</strong></footer>");
    const resize = '<script>function resize(){const card=document.querySelector("main");if(!card)return;card.style.zoom=Math.min(1,innerWidth/1600);parent.postMessage({type:"koda-card-size",height:Math.ceil(card.getBoundingClientRect().height)+4},"*")}addEventListener("resize",resize);resize();</script>';
    frame.srcdoc = markup.replace("<head>", '<head><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data:; connect-src \'none\'; form-action \'none\'; base-uri \'none\'">').replace("</head>", "<style>.asset-unavailable{position:absolute;inset:0;display:grid;place-items:center;opacity:.4;font-size:24px}body{overflow:hidden}" + css + "</style></head>").replace("</body>", resize + "</body>");
    $("#card-source").textContent = l.sample;
    $("#card-note").textContent = l.notes[kind];
  };
  listen(window, "message", event => {
    const e = event as MessageEvent;
    if (e.source === frame.contentWindow && e.data?.type === "koda-card-size" && Number.isFinite(e.data.height)) frame.style.height = Math.max(100, Math.min(view === "live" ? 12000 : 2400, e.data.height)) + "px";
  });
  const setMode = (next: Mode) => {
    if (!["player", "config", "cards", "customize"].includes(next)) return;
    remember();
    if ((mode === "cards" || mode === "customize") && (next === "cards" || next === "customize")) {
      tagState[next] = { ...tagState[mode] };
    }
    cancelQuery(); clearLive(); view = "sample";
    mode = next;
    $("#demo-title").textContent = l[mode][0];
    $("#demo-subtitle").textContent = l[mode][1];
    const isCard = mode === "cards" || mode === "customize";
    $("#clan-demo-tabs").hidden = mode !== "config" && mode !== "customize";
    $$("[data-view]").forEach(v => { v.hidden = v.dataset.view !== (isCard ? "cards" : mode); });
    $$("[data-mode]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
    $("#premium-palette").hidden = mode !== "customize";
    $("#premium-watermark").hidden = mode !== "customize";
    $("#studio-customize-link").hidden = mode !== "cards";
    (mode === "customize" ? $("#studio-premium-actions") : $("#studio-free-actions")).append(studioActions);
    watermarkText.required = mode === "customize" && watermark.value === "custom";
    $("#demo-watermark-field").hidden = watermark.value !== "custom";
    if (isCard) {
      const state = tagState[mode as "cards" | "customize"];
      accountTag.value = state.account; clanTag.value = state.clan; type.value = state.kind;
      status.textContent = l.status;
      renderCard();
    }
    dialog.scrollTop = 0;
  };
  $$("[data-open]").forEach(button => listen(button, "click", () => {
    lastFocus = button;
    setMode(button.dataset.open as Mode);
    if (!dialog.open) {
      savedOverflow = document.body.style.overflow;
      dialog.showModal();
      document.body.style.overflow = "hidden";
    }
    restart();
    $(".dialog-close").focus();
  }));
  $$("[data-mode]").forEach(button => listen(button, "click", () => setMode(button.dataset.mode as Mode)));
  // Explicit transfer from our sandboxed /config demo; never from other frames.
  listen(window, "message", event => {
    const e = event as MessageEvent;
    if (!dialog.open || mode !== "config" || e.source !== configFrame.contentWindow || e.origin !== "null") return;
    const data = e.data;
    if (data?.type !== "koda-studio-customize" ||
        typeof data.palette !== "string" || !Array.from(palette.options).some(o => o.value === data.palette) ||
        !["original", "custom", "hidden"].includes(data.watermark) ||
        typeof data.text !== "string" || data.text.length > 80 ||
        /[\x00-\x1f\x7f\u202A-\u202E\u2066-\u2069]/.test(data.text) ||
        (data.watermark === "custom" && !data.text.trim())) return;
    palette.value = data.palette;
    watermark.value = data.watermark;
    watermarkText.value = data.watermark === "custom" ? data.text.trim() : "";
    setMode("customize");
    type.focus();
  });
  listen($(".dialog-close"), "click", () => dialog.close());
  listen(dialog, "click", event => { if (event.target === dialog) dialog.close(); });
  const restoreOverflow = () => {
    if (savedOverflow !== null) { document.body.style.overflow = savedOverflow; savedOverflow = null; }
  };
  listen(dialog, "close", () => { cancelQuery(); clearLive(); remember(); restoreOverflow(); lastFocus?.focus(); restart(); });
  listen($("#card-query"), "submit", async event => {
    event.preventDefault();
    cancelQuery();
    const kind = type.value as Kind;
    const field = kind === "clan" ? clanTag : accountTag;
    const tag = "#" + field.value.trim().toUpperCase().replace(/^#+/, "");
    field.value = tag;
    if (!/^#[0289PYLQGRJCUV]{3,15}$/.test(tag)) { clearLive(); view = "empty"; renderCard(); status.textContent = l.invalid; field.focus(); return; }
    if (mode === "customize" && watermark.value === "custom" &&
        (!watermarkText.value.trim() || /[\x00-\x1f\x7f\u202A-\u202E\u2066-\u2069]/.test(watermarkText.value))) {
      watermarkText.focus();
      status.textContent = ll.invalidWatermark;
      return;
    }
    clearLive(); view = "empty"; renderCard();
    status.textContent = l.received;
    const controller = new AbortController();
    request = controller;
    generate.disabled = true; generate.textContent = ll.loading;
    const timer = setTimeout(() => controller.abort(), 90000);
    try {
      const mark = mode === "customize" ? watermark.value : "original";
      const response = await fetch("/api/koda/studio", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, tag, palette: mode === "customize" ? palette.value : "original", watermark: mark, text: mark === "custom" ? watermarkText.value.trim() : "" }),
        signal: controller.signal, cache: "no-store" });
      if (request !== controller || signal.aborted) return;
      if (!response.ok) {
        status.textContent = response.status === 404 ? ll.missing : response.status === 429 ? ll.busy : response.status === 422 ? ll.noBattles : ll.unavailable;
        return;
      }
      const result = await response.blob();
      if (request !== controller || signal.aborted) return;
      if (result.type !== "image/png" || !result.size || result.size > 10 * 1024 * 1024) throw new Error("invalid response");
      clearLive(); live = URL.createObjectURL(result); view = "live"; renderCard(); status.textContent = ll.success;
    } catch {
      if (request === controller && !signal.aborted) { clearLive(); view = "empty"; renderCard(); status.textContent = ll.unavailable; }
    } finally {
      clearTimeout(timer);
      if (request === controller) cancelQuery();
    }
  });
  listen(type, "change", () => { cancelQuery(); clearLive(); view = "sample"; status.textContent = l.status; renderCard(); });
  for (const field of [accountTag, clanTag]) listen(field, "input", () => {
    if (view !== "sample" || request) { cancelQuery(); clearLive(); view = "empty"; status.textContent = l.status; renderCard(); }
  });
  const changeCustomization = () => {
    if (view === "live" || request) { cancelQuery(); clearLive(); view = "empty"; status.textContent = ll.changed; }
    renderCard();
  };
  listen(palette, "change", changeCustomization);
  $$(".swatch").forEach(b => listen(b, "click", () => { palette.value = b.dataset.palette || "original"; changeCustomization(); }));
  listen(watermark, "change", () => { $("#demo-watermark-field").hidden = watermark.value !== "custom"; watermarkText.required = mode === "customize" && watermark.value === "custom"; changeCustomization(); });
  listen(watermarkText, "input", changeCustomization);
  listen($("#sample-card"), "click", () => { cancelQuery(); clearLive(); view = "sample"; renderCard(); status.textContent = l.example; });
  restart();

  return () => {
    lifecycle.abort();
    cancelQuery(); clearLive();
    observer?.disconnect();
    clearInterval(interval);
    clearTimeout(copyTimer);
    if (dialog.open) dialog.close();
    restoreOverflow();
    $$(".reveal-pending").forEach(el => el.classList.remove("reveal-pending", "is-visible"));
  };
}
