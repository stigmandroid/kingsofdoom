import { NextRequest, NextResponse } from "next/server";

import { getClanBySlug } from "@/config/clans";
import { isClanGamesRequestAuthorized } from "@/lib/security/clan-games-auth";
import { captureClanGamesBaseline } from "@/services/clan-games-baseline.service";
import { getClanGamesWindow, isClanGamesBaselineWindow } from "@/services/clan-games-calendar.service";

export async function POST(request: NextRequest) {
  if (!isClanGamesRequestAuthorized(request)) {
    return NextResponse.json({ success: false }, { status: 401 });
  }

  const now = new Date();
  const window = getClanGamesWindow(now);
  if (!isClanGamesBaselineWindow(window, now)) {
    return NextResponse.json({ success: true, skipped: true, window });
  }

  const results = [];
  for (const slug of ["kod", "kod-rec"] as const) {
    const clan = getClanBySlug(slug);
    if (!clan) return NextResponse.json({ success: false }, { status: 500 });

    try {
      results.push(await captureClanGamesBaseline(clan.tag, window.season, window));
    } catch (error) {
      console.error("[Clan Games] Falha na preparação:", slug, error);
      results.push({ clanTag: clan.tag, success: false });
    }
  }

  const success = results.every((result) => result.success);
  return NextResponse.json({ success, window, results }, { status: success ? 200 : 503 });
}
