#!/bin/bash
# ==========================================================
# Kings of Doom Command Center
# ----------------------------------------------------------
# Arquivo:
# scripts/cron/audit-cron.sh
#
# Responsabilidade:
# Comparar o crontab ativo com o modelo versionado.
# Operação somente de leitura.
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
# Delegar a comparação ao gerenciador comum.
exec python3 "$DIR/manage-cron.py" audit
