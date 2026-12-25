/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * app/api/koda/studio/route.ts
 *
 * Responsabilidade:
 * Atender consultas do Studio da KODA e controlar os parâmetros e recursos retornados.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 25/12/2026
 * ==========================================================
 */

import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
import { isStudioKind, normalizeStudioTag } from "@/lib/koda/studio-data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const MAX_IMAGE = 10 * 1024 * 1024;
const palettes = new Set(["original","ruby","emerald","violet","ocean","royalCrimson","midnightGold","imperialPurple","emeraldKingdom","arcticFrost","obsidianSilver","sapphireRoyal","infernoBronze","roseDynasty","royalChampagne","imperialIvory","goldenParchment","desertKingdom","vanillaEmerald","shadowLegion"]);
const reply = (error: string, status: number) => NextResponse.json({ error }, {
  status, headers: { "Cache-Control": "no-store", ...(status === 429 ? { "Retry-After": "60" } : {}) },
});
let active = 0;
export async function POST(request: Request) {
  // Body is kept small and style options are a closed set, never arbitrary CSS.
  if (!request.headers.get("content-type")?.includes("application/json")) return reply("invalid", 400);
  if (Number(request.headers.get("content-length")) > 2048) return reply("invalid", 400);
  let q: Record<string, unknown>;
  try {
    if (!request.body) return reply("invalid", 400);
    const reader = request.body.getReader();
    let size = 0; const chunks: Uint8Array[] = [];
    while (true) {
      const part = await reader.read();
      if (part.done) break;
      size += part.value.length;
      if (size > 2048) { await reader.cancel(); return reply("invalid", 400); }
      chunks.push(part.value);
    }
    const raw = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return reply("invalid", 400);
    q = raw;
  } catch { return reply("invalid", 400); }
  if (typeof q.kind !== "string" || !isStudioKind(q.kind) || typeof q.tag !== "string" ||
      q.tag.length > 16 || normalizeStudioTag(q.tag) !== q.tag ||
      typeof q.palette !== "string" || !palettes.has(q.palette) ||
      !["original", "hidden", "custom"].includes(String(q.watermark)) ||
      typeof q.text !== "string" || q.text.length > 80 || /[\x00-\x1f\x7f\u202A-\u202E\u2066-\u2069]/.test(q.text) ||
      (q.watermark === "custom" && !q.text.trim())) return reply("invalid", 400);
  if (active >= 2) return reply("busy", 429);
  active++;
  try {
    const secret = (await readFile(join(homedir(), ".config", "koda", "studio.key"), "utf8")).trim();
    if (!/^[a-f0-9]{64}$/.test(secret)) return reply("unavailable", 503);
    const upstream = await fetch("http://127.0.0.1:3100/internal/studio/card", {
      method: "POST", headers: { "Content-Type": "application/json", "x-koda-studio-secret": secret },
      body: JSON.stringify({ kind: q.kind, tag: q.tag, palette: q.palette, watermark: q.watermark, text: q.watermark === "custom" ? q.text.trim() : "" }),
      cache: "no-store", redirect: "error", signal: AbortSignal.timeout(85000),
    });
    if (!upstream.ok) {
      const codes: Record<number, string> = { 400: "invalid", 404: "not_found", 422: "no_battles", 429: "busy" };
      return codes[upstream.status] ? reply(codes[upstream.status], upstream.status) : reply("unavailable", 503);
    }
    if (!upstream.headers.get("content-type")?.startsWith("image/png") || Number(upstream.headers.get("content-length")) > MAX_IMAGE || !upstream.body) return reply("unavailable", 503);
    const reader = upstream.body.getReader();
    let size = 0; const chunks: Uint8Array[] = [];
    while (true) {
      const part = await reader.read();
      if (part.done) break;
      size += part.value.length;
      if (size > MAX_IMAGE) { await reader.cancel(); return reply("unavailable", 503); }
      chunks.push(part.value);
    }
    const png = Buffer.concat(chunks);
    if (png.length < 24 || !png.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) return reply("unavailable",503);
    return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
  } catch { return reply("unavailable", 503); }
  finally { active--; }
}
