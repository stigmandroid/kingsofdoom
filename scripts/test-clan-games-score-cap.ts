/**
 * ==========================================================
 * Kings of Doom Command Center
 * Arquivo: scripts/test-clan-games-score-cap.ts
 * Responsabilidade: regressão da pontuação por temporada em SQLite isolado.
 * Autor: stigmandroid
 * Última atualização: 26/12/2026
 * ==========================================================
 */

import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { getClanGamesPointsLimit, capClanGamesPoints } from "../services/clan-games-score-policy";
import { planClanGamesScoreRepair, repairClanGamesScores } from "../services/clan-games-score-repair.service";

async function main() {
  const original = process.cwd();
  const temp = mkdtempSync(join(tmpdir(), "kod-score-cap-"));
  process.chdir(temp);
  const { database: db } = await import("../lib/db/database");
  try {
    const repo = await import("../repositories/clan-games.repository");
    const { getLatestClanGames } = await import("../services/clan-games-history.service");
    const season = "2026-12";
    const before = "2026-12-22T07:50:00.000Z";
    const after = "2026-12-26T21:00:00.000Z";
    const event = repo.ensureClanGamesEvent("#2GQ2UC2PV", season, before);
    const member = (id: number, tag: string) =>
      repo.listClanGamesMembers(id).find(row => row.player_tag === tag)!;
    function add(eventId: number, playerTag: string, baselinePoints = 0) {
      repo.upsertClanGamesMemberBaseline({
        eventId, playerTag, playerName: playerTag, baselinePoints,
        gamesChampionBaseline: 100_000, capturedAt: before,
      });
    }

    assert.equal(getClanGamesPointsLimit(season), 10_000);
    assert.equal(getClanGamesPointsLimit("2027-01"), null);
    assert.equal(capClanGamesPoints("2027-01", 11_450), 11_450);
    assert.throws(() => capClanGamesPoints(season, -1));
    assert.throws(() => capClanGamesPoints(season, NaN));
    add(event.id, "#R");
    add(event.id, "#P");
    add(event.id, "#M", 1_000);
    add(event.id, "#B", 11_450);
    assert.equal(member(event.id, "#B").current_points, 10_000);
    assert.equal(member(event.id, "#B").baseline_points, 11_450);
    repo.updateClanGamesMemberSnapshot(event.id, "#R", 102_150, after);
    assert.equal(member(event.id, "#R").current_points, 2_150);
    repo.updateClanGamesMemberSnapshot(event.id, "#R", 110_050, after);
    assert.equal(member(event.id, "#R").current_points, 10_000);
    assert.equal(member(event.id, "#R").games_champion_current, 110_050);
    repo.updateClanGamesMemberSnapshot(event.id, "#R", 110_600, after);
    assert.equal(member(event.id, "#R").current_points, 10_000);
    assert.equal(member(event.id, "#R").games_champion_current, 110_600);
    assert.throws(() => repo.updateClanGamesMemberSnapshot(event.id, "#R", 110_500, after));
    repo.updateClanGamesMemberSnapshot(event.id, "#P", 109_900, after);
    repo.updateClanGamesMemberSnapshot(event.id, "#M", 109_050, after);
    assert.equal(member(event.id, "#M").current_points, 10_000);
    repo.updateClanGamesBaselinePoints(event.id, "#M", 1_500);
    assert.equal(member(event.id, "#M").current_points, 10_000);
    assert.equal(member(event.id, "#M").baseline_points, 1_500);
    assert.equal(repo.refreshClanGamesEventTotal(event.id), 39_900);
    const view = getLatestClanGames(event.clan_tag)!;
    assert.equal(view.maxPoints, 10_000);
    assert.equal(view.averagePointsPerParticipant, 9_975);
    assert.equal(view.totalPoints, 39_900);
    assert.equal(repo.listPlayerClanGamesHistory("#R")[0].points, 10_000);

    // Fixture de dados históricos incorretos, produzidos pela versão anterior.
    db.prepare("UPDATE clan_games_members SET current_points = 10050 WHERE clan_games_event_id = ? AND player_tag = '#R'").run(event.id);
    db.prepare("UPDATE clan_games_events SET total_points = 39950 WHERE id = ?").run(event.id);
    const other = repo.ensureClanGamesEvent("#REC", season, before);
    add(other.id, "#X");
    db.prepare("UPDATE clan_games_members SET current_points = 11450 WHERE clan_games_event_id = ?").run(other.id);
    db.prepare("UPDATE clan_games_events SET total_points = 11450 WHERE id = ?").run(other.id);
    const unknown = repo.ensureClanGamesEvent("#OLD", "2026-11", before);
    add(unknown.id, "#R");
    repo.updateClanGamesMemberSnapshot(unknown.id, "#R", 110_600, after);
    assert.equal(member(unknown.id, "#R").current_points, 10_600);

    assert.throws(() => repairClanGamesScores(db, season), /TRANSACTION_REQUIRED/);
    const plan = planClanGamesScoreRepair(db, season);
    assert.equal(plan.affectedRows, 2);
    assert.equal(plan.excessPoints, 1_500);
    assert.equal(plan.affected.length, 2);
    assert.equal(plan.blockedEvents, 0);
    assert.equal(member(event.id, "#R").current_points, 10_050);
    assert.throws(() => repo.completeClanGamesEvent(event.id, after), /REPAIR_REQUIRED/);
    assert.equal(repo.findClanGamesEventById(event.id)!.state, "active");

    // Recusa proteção de finalização e restaura fixture antes do reparo.
    db.prepare("UPDATE clan_games_events SET finalization_attempts = 1 WHERE id = ?").run(other.id);
    db.exec("BEGIN IMMEDIATE");
    assert.throws(() => repairClanGamesScores(db, season), /REPAIR_BLOCKED/);
    db.exec("ROLLBACK");
    assert.equal(member(event.id, "#R").current_points, 10_050);
    db.prepare("UPDATE clan_games_events SET finalization_attempts = 0, state = 'completed' WHERE id = ?").run(other.id);
    db.exec("BEGIN IMMEDIATE");
    assert.throws(() => repairClanGamesScores(db, season), /REPAIR_BLOCKED/);
    db.exec("ROLLBACK");
    db.prepare("UPDATE clan_games_events SET state = 'active' WHERE id = ?").run(other.id);

    db.exec("BEGIN IMMEDIATE");
    assert.equal(repairClanGamesScores(db, season).affected.length, 0);
    db.exec("COMMIT");
    assert.equal(member(event.id, "#R").current_points, 10_000);
    assert.equal(member(event.id, "#R").games_champion_current, 110_600);
    assert.equal(repo.findClanGamesEventById(event.id)!.total_points, 39_900);
    assert.equal(repo.findClanGamesEventById(other.id)!.total_points, 10_000);
    assert.equal(member(unknown.id, "#R").current_points, 10_600);
    assert.equal(planClanGamesScoreRepair(db, season).affectedRows, 0);
    assert.throws(() => planClanGamesScoreRepair(db, "2026-11"), /NOT_CONFIRMED/);
    repo.completeClanGamesEvent(event.id, after);
    assert.equal(repo.findClanGamesEventById(event.id)!.state, "completed");
    assert.equal(repo.listClanGamesMembers(event.id)[0].final_rank, 1);
    repo.updateClanGamesBaselinePoints(event.id, "#R", 0);
    assert.equal(member(event.id, "#R").current_points, 10_000);
    assert.equal(planClanGamesScoreRepair(db, season).affected.length, 0);
    console.log("KOD_CLAN_GAMES_SCORE_CAP_REGRESSION_OK");
  } finally {
    db.close();
    process.chdir(original);
    rmSync(temp, { recursive: true, force: true });
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
