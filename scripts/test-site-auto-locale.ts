/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * scripts/test-site-auto-locale.ts
 *
 * Responsabilidade:
 * Validar a negociação real do proxy sem servidor, API ou banco.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 29/12/2026
 * ==========================================================
 */

import assert from "node:assert/strict";
import { NextRequest } from "next/server";
import proxy, { config } from "../proxy";
import { routing } from "../i18n/routing";

const origin = "https://kingsofdoom.com";
let checks = 0;
function eq(actual: unknown, expected: unknown, label: string) {
  assert.equal(actual, expected, label);
  checks++;
}

eq(routing.defaultLocale, "en", "fallback internacional");
eq(routing.localeDetection, true, "negociação do navegador");
eq(routing.localeCookie, false, "sem cookie de preferência");
eq(routing.localePrefix, "always", "prefixo obrigatório");

function redirect(path: string, accept: string | null, expected: string, cookie?: string) {
  const headers = new Headers();
  if (accept !== null) headers.set("accept-language", accept);
  if (cookie) headers.set("cookie", cookie);
  const response = proxy(new NextRequest(origin + path, { headers }));
  eq(response.status, 307, path + " " + accept + " redirect temporário");
  const location = response.headers.get("location");
  assert.ok(location, "Location obrigatória: " + accept);
  const actual = new URL(location, origin);
  const target = new URL(expected, origin);
  eq(actual.origin, origin, "preservar origem");
  eq(actual.pathname.replace(/\/$/, ""), target.pathname.replace(/\/$/, ""), path + " " + accept);
  eq(actual.search, target.search, "preservar query");
  eq(response.headers.has("set-cookie"), false, "não persistir idioma");
}

for (const [accept, locale] of [
  ["pt-BR,pt;q=0.9,en;q=0.8", "pt-BR"],
  ["pt-PT", "pt-BR"],
  ["pt", "pt-BR"],
  ["en-US,en;q=0.9", "en"],
  ["en-GB", "en"],
  ["es-ES,es;q=0.9", "es"],
  ["es-MX", "es"],
  ["bn-BD", "en"],
  ["hi-IN", "en"],
  ["ar-AE", "en"],
  ["ja-JP", "en"],
  ["fr-FR", "en"],
  ["de-DE", "en"],
  ["zh-CN", "en"],
  ["*","en"],
  ["fr-FR,es;q=0.8,en;q=0.5", "es"],
  ["en;q=0.4,pt-BR;q=0.9", "pt-BR"],
] as const) redirect("/", accept, "/" + locale);

redirect("/", null, "/en");
redirect("/", "en-US", "/en", "NEXT_LOCALE=pt-BR");
redirect("/clans/kod?source=whatsapp", "es-MX", "/es/clans/kod?source=whatsapp");
redirect("/koda?source=whatsapp", "en-GB", "/en/koda?source=whatsapp");

for (const [path, accept] of [
  ["/pt-BR/koda?source=whatsapp", "en-US"],
  ["/en/koda", "pt-BR"],
  ["/es/clans/kod", "en-GB"],
  ["/en/koda/verify/synthetic-token", "es-MX"],
  ["/pt-BR/koda/premium", "en-US"],
] as const) {
  const response = proxy(new NextRequest(origin + path, {
    headers: { "accept-language": accept, cookie: "NEXT_LOCALE=es" },
  }));
  eq(response.headers.get("location"), null, "não redirecionar URL explícita " + path);
  eq(response.headers.has("set-cookie"), false, "não persistir idioma");
}

// Garante que o matcher atual continue excluindo tráfego não localizado.
// O teste não chama nenhum endpoint nem valida tokens.
const matches = (path: string) => config.matcher.some(
  matcher => new RegExp("^" + matcher + "$").test(path),
);
for (const path of ["/", "/koda", "/en/koda", "/es/clans/kod"]) {
  eq(matches(path), true, "rota pública " + path);
}
for (const path of [
  "/api/koda/studio",
  "/api/koda/verification/synthetic-token",
  "/api/admin/database-backup",
  "/_next/static/chunk.js",
  "/_vercel/insights/view",
  "/favicon.ico",
  "/koda/config/player/synthetic-token",
  "/koda/mercadopago/webhook",
]) eq(matches(path), false, "rota excluída " + path);

console.log("KOD_SITE_AUTO_LOCALE_OK", { checks });
