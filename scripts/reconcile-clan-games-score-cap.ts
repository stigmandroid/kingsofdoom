/**
 * ==========================================================
 * Kings of Doom Command Center
 * Arquivo: scripts/reconcile-clan-games-score-cap.ts
 * Responsabilidade: auditar e reparar uma edição com backup SQLite.
 * Autor: stigmandroid
 * Última atualização: 26/12/2026
 * ==========================================================
 */

import { closeSync, existsSync, openSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { backup, DatabaseSync } from "node:sqlite";
import { planClanGamesScoreRepair, repairClanGamesScores } from "../services/clan-games-score-repair.service";

async function main() {
  const [mode, season, source, destination, ...extra] = process.argv.slice(2);
  if (!season || !source || extra.length ||
    (mode === "--dry-run" ? destination !== undefined : mode !== "--apply" || !destination)) {
    throw new Error("Uso: --dry-run YYYY-MM banco.sqlite | --apply YYYY-MM banco.sqlite backup-novo.sqlite");
  }
  const sourcePath = resolve(source);
  if (!existsSync(sourcePath) || !statSync(sourcePath).isFile()) {
    throw new Error("CLAN_GAMES_DATABASE_NOT_FOUND");
  }
  const db = new DatabaseSync(sourcePath, { readOnly: mode === "--dry-run", timeout: 5000 });
  let transaction = false;
  try {
    db.exec(mode === "--dry-run" ? "BEGIN" : "BEGIN IMMEDIATE");
    transaction = true;
    const plan = planClanGamesScoreRepair(db, season);
    console.log("KOD_CLAN_GAMES_CAP_PLAN", JSON.stringify(plan));
    if (mode === "--dry-run") {
      db.exec("COMMIT");
      transaction = false;
      console.log("KOD_CLAN_GAMES_DRY_RUN_OK");
      return;
    }
    if (plan.blockedEvents) throw new Error("CLAN_GAMES_REPAIR_BLOCKED");
    if (!plan.affected.length) {
      db.exec("COMMIT");
      transaction = false;
      console.log("KOD_CLAN_GAMES_REPAIR_NOOP");
      return;
    }

    // O escritor mantém a reserva; uma conexão de leitura copia o estado anterior,
    // incluindo o WAL. Nunca sobrescrever um backup preexistente.
    const backupPath = resolve(destination);
    closeSync(openSync(backupPath, "wx", 0o600));
    const reader = new DatabaseSync(sourcePath, { readOnly: true, timeout: 5000 });
    try { await backup(reader, backupPath); } finally { reader.close(); }
    const saved = new DatabaseSync(backupPath, { readOnly: true });
    try {
      const check = saved.prepare("PRAGMA quick_check").all();
      if (check.length !== 1 || check[0].quick_check !== "ok" ||
        JSON.stringify(planClanGamesScoreRepair(saved, season)) !== JSON.stringify(plan)) {
        throw new Error("CLAN_GAMES_BACKUP_INVALID");
      }
    } finally { saved.close(); }
    console.log("KOD_CLAN_GAMES_BACKUP_OK", backupPath);

    const after = repairClanGamesScores(db, season);
    db.exec("COMMIT");
    transaction = false;
    console.log("KOD_CLAN_GAMES_CAP_AFTER", JSON.stringify(after));
    console.log("KOD_CLAN_GAMES_REPAIR_OK");
  } finally {
    if (transaction) db.exec("ROLLBACK");
    db.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
