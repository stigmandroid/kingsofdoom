/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * scripts/run-clan-games-monthly.mjs
 *
 * Responsabilidade:
 * Acionar a rotina mensal dos Jogos do Clã.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 26/12/2026
 * ==========================================================
 */

const secret = process.env.CLAN_GAMES_ADMIN_SECRET;
if (!secret) throw new Error("CLAN_GAMES_ADMIN_SECRET ausente.");

const now = new Date();
const baselineHour = now.getUTCDate() === 22 && now.getUTCHours() === 7;
const baseline = process.argv.includes("--baseline");
const test = process.argv.includes("--test");

if (!test && (baseline ? !baselineHour : baselineHour)) process.exit(0);

const url = new URL("/api/admin/clan-games-prepare", "https://kingsofdoom.com");
if (!test && !baseline) url.searchParams.set("routine", "monthly");

const response = await fetch(url, {
  method: "POST",
  headers: { "x-kod-clan-games-secret": secret },
  redirect: "error",
  signal: AbortSignal.timeout(480_000),
});

const result = await response.json().catch(() => null);
const accepted = response.ok && result?.success === true;
const skipped = result?.skipped === true;
console.log(JSON.stringify({
  at: new Date().toISOString(),
  status: response.status,
  success: accepted,
  skipped,
  results: result?.results?.map(({ eventId, clanTag, action, success, capturedMembers, failedMembers }) => ({
    eventId, clanTag, action, success, capturedMembers, failedMembers,
  })),
}));

if (!accepted || (test && !skipped) || (baseline && skipped)) process.exitCode = 1;
