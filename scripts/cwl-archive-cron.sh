#!/bin/bash
# ==========================================================
# Kings of Doom Command Center
# ----------------------------------------------------------
# Arquivo:
# scripts/cwl-archive-cron.sh
#
# Responsabilidade:
# Solicitar ao site o arquivamento de Liga de Guerras de Clãs (CWL).
# Executado pelo cron da VPS; não pertence à KODA.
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


# Fixar o diretório para localizar a configuração de produção.
cd /home/stigmandroid/apps/kingsofdoom || exit 1

# Ler a credencial local sem gravá-la no código ou no log.
SECRET=$(grep '^CWL_ARCHIVE_SECRET=' .env.local | cut -d= -f2-)

# Chamar o endpoint local; anexar resposta e erros ao log.
# O bloqueio de concorrência é aplicado pelo crontab otimizado.
curl -s -X POST \
  -H "x-kod-cwl-secret: $SECRET" \
  http://localhost:3000/api/admin/cwl-archive \
  >> /home/stigmandroid/apps/kingsofdoom/logs/cwl-archive-cron.log 2>&1

# Separar as respostas consecutivas no arquivo de log.
echo "" >> /home/stigmandroid/apps/kingsofdoom/logs/cwl-archive-cron.log
