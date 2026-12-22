import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const dir = new URL("../components/koda/landing/", import.meta.url);
const read = (name) => readFileSync(new URL(name, dir), "utf8");
const json = (name) => JSON.parse(read(name));

const titles = new Set();
for (const locale of ["pt-BR", "en", "es"]) {
  const content = json(locale + ".json");
  const html = content.html.join("\n");
  assert.equal(content.commands.length, 36, locale);
  assert(content.commands.some((row) => row[1].startsWith("/seguir")), locale);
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
  const cards = json("cards-" + locale + ".json");
  assert.deepEqual(Object.keys(cards).sort(), ["arsenal", "clan", "rank"], locale);
}
assert.equal(titles.size, 3);
for (const palette of Object.values(json("themes.json"))) assert.equal(Object.keys(palette).length, 20);
assert(read("landing.css").includes(".koda-landing"));
console.log("KODA_LANDING_CONTENT_OK (PT/EN/ES, commands, contact links, sandboxed demos and themes)");
