#!/usr/bin/env python3
"""Gerencia somente as seis entradas conhecidas do Kings of Doom."""
import argparse
import os
from pathlib import Path
import subprocess
import tempfile
import difflib

HERE = Path(__file__).resolve().parent
MARKERS = ("scripts/cwl-archive-cron.sh", "scripts/war-archive-cron.sh",
           "/api/internal/war-monitor", "npm run raid:collect",
           "scripts/run-clan-games-monthly.mjs")

def entries(name):
    return (HERE / name).read_text().splitlines()

def candidate(current, old, new):
    lines = current.splitlines(keepends=True)
    counts = [0] * len(old)
    for i, raw in enumerate(lines):
        line = raw.rstrip("\r\n")
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        matches = [j for j in range(len(old)) if line in (old[j], new[j])]
        if len(matches) == 1:
            j = matches[0]
            counts[j] += 1
            lines[i] = new[j] + "\n"
        elif any(m in line for m in MARKERS):
            raise ValueError("Entrada relacionada inesperada; nenhuma alteracao aplicada.")
    if counts != [1] * len(old):
        raise ValueError(f"Entradas ausentes ou duplicadas: {counts}; nenhuma alteracao aplicada.")
    return "".join(lines)

def read_cron():
    return subprocess.check_output(["crontab", "-l"], text=True)

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("mode", choices=["audit", "plan", "apply"])
    args = parser.parse_args()
    old, new = entries("legacy.crontab"), entries("kingsofdoom.crontab")
    current = read_cron()
    desired = candidate(current, old, new)
    if current == desired:
        print("CRONTAB_JA_OTIMIZADO")
        return
    print("".join(difflib.unified_diff(current.splitlines(True), desired.splitlines(True), fromfile="atual", tofile="proposto")))
    if args.mode != "apply":
        print("SOMENTE_LEITURA: nenhuma alteracao aplicada")
        return
    if os.environ.get("USER") != "stigmandroid" or os.getuid() == 0:
        raise ValueError("Execute como stigmandroid, sem sudo.")
    root = Path("/home/stigmandroid/apps/kingsofdoom")
    for name in ("cwl-archive-cron.sh", "war-archive-cron.sh", "run-raid-collector.ts", "run-clan-games-monthly.mjs"):
        if not (root / "scripts" / name).is_file():
            raise ValueError(f"Script ausente: {name}")
    if not (root / "logs").is_dir() or not os.access(root / "logs", os.W_OK):
        raise ValueError("Diretorio logs indisponivel")
    os.umask(0o077)
    base = Path.home() / "backups" / "cron"
    base.mkdir(parents=True, exist_ok=True)
    backup = Path(tempfile.mkdtemp(prefix="kingsofdoom-", dir=base))
    (backup / "original.crontab").write_text(current)
    (backup / "optimized.crontab").write_text(desired)
    print(f"BACKUP: {backup / 'original.crontab'}", flush=True)
    if read_cron() != current:
        raise ValueError("Crontab mudou durante a preparacao; abortado.")
    subprocess.run(["crontab", str(backup / "optimized.crontab")], check=True)
    if read_cron() != desired:
        raise ValueError("Validacao posterior falhou; confira backup e crontab manualmente.")
    print("CRONTAB_OTIMIZACAO_OK")

if __name__ == "__main__":
    main()
