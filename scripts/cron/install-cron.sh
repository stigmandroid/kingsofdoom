#!/bin/bash
# ==========================================================
# Kings of Doom Command Center
# ----------------------------------------------------------
# Arquivo:
# scripts/cron/install-cron.sh
#
# Responsabilidade:
# Preparar ou instalar a migração dos agendamentos do site.
# Por padrão, apenas exibe a proposta; --apply instala.
#
# Autor:
# stigmandroid
#
# Última atualização:
# 14/12/2026
#
# Versão:
# Infra RC2
#
# Status:
# Em validação — implantação pendente
# ==========================================================

# Interromper em caso de erro ou variável indefinida.
set -euo pipefail
# Resolver o diretório do script independentemente do cwd.
DIR=$(cd -- "$(dirname -- "$0")" && pwd)
# Exigir opção explícita para alterar o crontab.
if [[ ${1:-} == --apply ]]; then
  exec python3 "$DIR/manage-cron.py" apply
fi
# Sem --apply, apresentar somente a prévia.
exec python3 "$DIR/manage-cron.py" plan
