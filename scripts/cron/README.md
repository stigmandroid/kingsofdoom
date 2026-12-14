<!--
==========================================================
Kings of Doom Command Center
----------------------------------------------------------
Arquivo:
scripts/cron/README.md

Responsabilidade:
Documentar instalação, auditoria, limites e rollback dos agendamentos.

Autor:
stigmandroid

Última atualização:
14/12/2026

Versão:
Infra RC2

Status:
Implantado em produção — validação operacional em andamento
==========================================================

-->

# Agendamentos Kings of Doom — 14/12/2026

Origem: produção, commit 9b50991. Usuário stigmandroid, VPS UTC, caminho /home/stigmandroid/apps/kingsofdoom.

- `legacy.crontab`: seis entradas originais, com comentários de manutenção e sem comentários gerais do usuário.
- `kingsofdoom.crontab`: seis entradas otimizadas, frequências preservadas.
- `bash scripts/cron/audit-cron.sh`: compara sem modificar.
- `bash scripts/cron/install-cron.sh`: prévia sem modificar.
- `bash scripts/cron/install-cron.sh --apply`: backup privado, validação e instalação. Requer as seis entradas conhecidas; aborta em caso de ausência, duplicidade ou divergência. Preserva outras linhas. Não é instalador para VPS vazia.

Rollback: conferir `crontab -l` e o caminho do backup exibido; se não houver alterações posteriores a preservar, executar `crontab /caminho/exato/original.crontab`. Não reinicia processos. Não executar simultaneamente com outro editor do crontab.

Os scripts CWL e guerra mantêm os comandos originais; no RC2 receberam cabeçalhos e comentários. Os locks são locais por tarefa e não bloqueiam requisições externas ao mesmo endpoint. Se um lock estiver ocupado, a execução daquela janela é ignorada; próxima janela mantém frequência. Os locks de Jogos do Clã permanecem compartilhados com o baseline. Não adicionamos timeout HTTP, nice, mudanças nos serviços ou nos bancos: timeouts no cliente não garantem cancelamento no servidor. Não há garantia de eliminar sobreposição entre tarefas diferentes ou a limitação do provedor.

Não incluir .env.local, logs, backups ou credenciais no Git. Os scripts TypeScript/MJS já versionados não são substituídos. Consultar também os procedimentos integrados ao [DEPLOY.md](../../DEPLOY.md). Para uma migração limpa, revisar os caminhos e instalar as entradas em um crontab novo manualmente; este instalador é destinado à migração das seis entradas existentes.
