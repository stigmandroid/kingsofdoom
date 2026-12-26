/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * app/api/admin/clan-games-prepare/route.ts
 *
 * Responsabilidade:
 * Coordenar a preparação administrativa dos Jogos do Clã.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 26/12/2026
 * ==========================================================
 */

import { NextRequest, NextResponse } from "next/server";

import { getClanBySlug } from "@/config/clans";
import { isClanGamesRequestAuthorized } from "@/lib/security/clan-games-auth";
import { captureClanGamesBaseline } from "@/services/clan-games-baseline.service";
import { getClanGamesWindow, isClanGamesBaselineWindow } from "@/services/clan-games-calendar.service";

import { listActiveClanGamesEvents } from "@/repositories/clan-games.repository";
import { collectClanGamesEvent } from "@/services/clan-games-collector.service";
import {
  finalizeClanGamesEvent,
  getClanGamesFinalizationReadiness,
  prepareClanGamesFinalization,
} from "@/services/clan-games-lifecycle.service";

export async function POST(request: NextRequest) {
  if (!isClanGamesRequestAuthorized(request)) {
    return NextResponse.json({ success: false }, { status: 401 });
  }

  const now = new Date();
  const window = getClanGamesWindow(now);
  if (!isClanGamesBaselineWindow(window, now)) {
    if (request.nextUrl.searchParams.get("routine") === "monthly") {
      return runMonthlyCollection(now);
    }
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

async function runMonthlyCollection(now: Date) {
  const at = now.toISOString();
  const events = listActiveClanGamesEvents().filter(
    (event) => event.scheduled_starts_at && event.scheduled_ends_at && event.scheduled_starts_at <= at,
  );
  const results = [];

  for (const event of events) {
    try {
      if (at < event.scheduled_ends_at!) {
        const result = await collectClanGamesEvent(event, at);
        results.push({ eventId: event.id, action: "collect", success: result.errors === 0 });
        continue;
      }

      let ready = getClanGamesFinalizationReadiness(event.id).ready;
      if (!ready) {
        const observation = await prepareClanGamesFinalization(event.id);
        if (!observation.success) {
          results.push({ eventId: event.id, action: "reconcile", success: false });
          continue;
        }
        ready = getClanGamesFinalizationReadiness(event.id).ready;
      }
      if (ready) await finalizeClanGamesEvent(event.id);
      results.push({ eventId: event.id, action: ready ? "finalize" : "reconcile", success: true });
    } catch (error) {
      console.error("[Clan Games] Falha na rotina mensal:", event.id, error);
      results.push({ eventId: event.id, success: false });
    }
  }

  const success = results.every((result) => result.success);
  return NextResponse.json({ success, skipped: results.length === 0, results }, { status: success ? 200 : 503 });
}
