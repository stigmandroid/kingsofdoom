import { NextResponse } from "next/server";
import { createStudioLookup, isStudioKind, normalizeStudioTag } from "@/lib/koda/studio-data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const lookup = createStudioLookup();
const reply = (body: object, status = 200) => NextResponse.json(body, {
  status, headers: { "Cache-Control": "no-store", ...(status === 429 ? { "Retry-After": "60" } : {}) },
});

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const kind = params.get("kind") || "", rawTag = params.get("tag") || "";
  const tag = rawTag.length <= 16 ? normalizeStudioTag(rawTag) : null;
  if (!isStudioKind(kind) || !tag) return reply({ error: "invalid" }, 400);
  try {
    const data = await lookup(kind, tag, process.env.CLASH_API_TOKEN || "");
    return reply({ data });
  } catch (error) {
    const code = error instanceof Error ? error.message : "";
    if (code === "not_found") return reply({ error: code }, 404);
    if (code === "busy") return reply({ error: code }, 429);
    return reply({ error: "unavailable" }, 503);
  }
}
