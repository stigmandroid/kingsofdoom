/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * scripts/test-koda-landing.mjs
 *
 * Responsabilidade:
 * Validar o conteúdo e os recursos da página institucional da KODA.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 26/12/2026
 * ==========================================================
 */

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const dir = new URL("../components/koda/landing/", import.meta.url);
const read = (name) => readFileSync(new URL(name, dir), "utf8");
const json = (name) => JSON.parse(read(name));

// Pre-launch landing: public prices are intentionally absent, including demo iframes.
const prelaunch = {
  "pt-BR": { free: "Grátis", soon: "Em breve", badge: "Demonstração disponível", account: "Possibilidade de ampliar a cobertura para contas adicionais.", group: "Possibilidade de ampliar a cobertura para grupos adicionais.", announcement: "Preços e data de lançamento serão anunciados pelos canais oficiais da KODA." },
  en: { free: "Free", soon: "Coming soon", badge: "Demo available", account: "Coverage can be expanded to additional accounts.", group: "Coverage can be expanded to additional groups.", announcement: "Pricing and the launch date will be announced through KODA’s official channels." },
  es: { free: "Gratis", soon: "Próximamente", badge: "Demostración disponible", account: "Posibilidad de ampliar la cobertura a cuentas adicionales.", group: "Posibilidad de ampliar la cobertura a grupos adicionales.", announcement: "Los precios y la fecha de lanzamiento se anunciarán en los canales oficiales de KODA." },
};

const titles = new Set();
for (const locale of ["pt-BR", "en", "es"]) {
  const content = json(locale + ".json");
  const html = content.html.join("\n");
  assert.equal(content.commands.length, 36, locale);
  assert(content.commands.some((row) => row[1].startsWith("/seguir")), locale);
  const p = prelaunch[locale];
  const statuses = [...html.matchAll(/<div class="price">([^<]+)<\/div>/g)].map(m => m[1]);
  assert.deepEqual(statuses, [p.free, p.soon, p.soon], locale);
  assert.equal(html.split('<span class="pill gold">' + p.badge + '</span>').length - 1, 2, locale);
  const feet = [...html.matchAll(/<p class="plan-foot">([^<]+)<\/p>/g)].map(m => m[1]);
  assert.equal(feet.length, 3, locale);
  assert.equal(feet[1], p.account, locale);
  assert.equal(feet[2], p.group, locale);
  const playerDemo = html.match(/data-view="player"[\s\S]*?<\/iframe>/)?.[0];
  assert(playerDemo?.includes(p.announcement), locale);
  assert(html.includes('<p class="notice">' + p.announcement), locale);
  assert(!/(?:R\$|US\$|€|&euro;|&#8364;)/i.test(JSON.stringify(content)), locale + ": public pricing leaked");
  const title = html.match(/<h1>(.*?)<\/h1>/s)?.[1];
  assert(title, locale);
  titles.add(title);
  assert.equal((html.match(/href="https:\/\/wa\.me\//g) || []).length, 3, locale);
  assert(html.includes("/brand/whatsapp-black.svg"), locale);
  assert(html.includes("https://supercell.com/en/fan-content-policy/"), locale);
  const frames = [...html.matchAll(/<iframe\b([^>]*)>/g)];
  assert.equal(frames.length, 3, locale);
  assert(frames.every((frame) => /sandbox="/.test(frame[1]) && !frame[1].includes("allow-same-origin")), locale);
  assert.equal((html.match(/connect-src/g) || []).length >= 2, true, locale);
  assert.equal((html.match(/form-action/g) || []).length >= 2, true, locale);
  assert(html.includes("inert") && html.includes("aria-hidden"), locale);
  const final = html.match(/<section class="final">[\s\S]*?<\/section>/)?.[0];
  assert(final?.includes('class="wa-icon"'), locale);
  const premiumRows = [...html.matchAll(/&lt;label class=&quot;switch-row premium-row&quot;&gt;[\s\S]*?&lt;\/label&gt;/g)];
  assert.equal(premiumRows.length, 10, locale);
  for (const [row] of premiumRows) {
    const title = row.match(/&lt;strong&gt;[\s\S]*?&lt;\/strong&gt;/)?.[0];
    assert(title && !title.includes("premium-badge"), locale);
    assert(/premium-control&quot;&gt;&lt;span class=&quot;premium-meta&quot;&gt;[\s\S]*?premium-lock[\s\S]*?class=&quot;switch&quot;&gt;/.test(row), locale);
    assert.equal((row.match(/type=&quot;checkbox&quot;/g) || []).length, 1, locale);
  }
  assert.equal((html.match(/class=&quot;premium-heading&quot;/g) || []).length, 2, locale);
  const cards = json("cards-" + locale + ".json");
  assert.deepEqual(Object.keys(cards).sort(), ["arsenal", "clan", "rank"], locale);
}
assert.equal(titles.size, 3);
for (const palette of Object.values(json("themes.json"))) assert.equal(Object.keys(palette).length, 20);
const css = read("landing.css");
assert(css.includes(".koda-landing .finalgrid > img{"));
assert(!css.includes(".koda-landing .finalgrid img{"));
assert(css.includes(".koda-landing .btn > .wa-icon{"));
assert(css.includes("max-width:18px;min-height:18px;max-height:18px"));

assert(css.includes(".koda-landing .final .koda-unofficial{width:100%;max-width:1126px;margin:28px auto 0;"));
console.log("KODA_LANDING_CONTENT_OK (PT/EN/ES, commands, contact links, sandboxed demos and themes)");
const studioRoute = readFileSync(new URL("../app/api/koda/studio/route.ts", import.meta.url), "utf8");
const runtime = read("runtime.ts");
assert(studioRoute.includes("http://127.0.0.1:3100/internal/studio/card"));
assert(studioRoute.includes('export async function POST'));
assert(studioRoute.includes('"X-Content-Type-Options": "nosniff"'));
assert(!runtime.includes("renderLiveCard("));
assert(runtime.includes("URL.createObjectURL(result)"));
assert(runtime.includes("URL.revokeObjectURL(live)"));
assert(runtime.includes('response.blob()'));
assert(css.includes(".hero-copy .actions{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr)"));
console.log("KODA_STUDIO_PNG_CONTRACT_OK");

for (const locale of ["pt-BR", "en", "es"]) {
  const html = json(locale + ".json").html.join("\n");
  assert(html.includes('id="studio-customize-link" data-mode="customize"'), locale);
  assert(html.includes('id="studio-free-actions"'), locale);
  assert(html.includes('id="studio-premium-actions"'), locale);
  assert.equal((html.match(/id="generate-card"/g) || []).length, 1, locale);
  assert(html.includes('<form class="studio-controls" id="card-query">'), locale);
  assert(html.includes('id=&quot;studio-use-config&quot;'), locale);
  assert(html.includes("type:'koda-studio-customize'"), locale);
}
assert(css.includes("#comecar .actions{justify-content:center;"));
assert(runtime.includes('e.source !== configFrame.contentWindow'));
assert(runtime.includes('e.origin !== "null"'));
assert(runtime.includes('palette.value = data.palette'));
assert(runtime.includes('watermark.value = data.watermark'));
assert(runtime.includes('tagState[next] = { ...tagState[mode] }'));
assert(runtime.includes('mode === "customize" ? palette.value : "original"'));
console.log("KODA_STUDIO_CUSTOMIZATION_R7_OK");

console.log("KODA_PRELAUNCH_NO_PUBLIC_PRICES_OK (PT/EN/ES, plans and demos)");
