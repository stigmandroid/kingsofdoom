# Integridade dos Jogos do Clã — Command Center

Autor: stigmandroid | Atualização: 26/12/2026

## Incidente e regra

Na edição 2026-12, o jogo limita a pontuação individual a 10.000 pontos.
O site persistia a soma do baseline manual com a diferença positiva da
conquista vitalícia Games Champion, sem aplicar esse limite. Assim, uma leitura
de 2.150 + 7.900 produzia 10.050. O contador bruto não é uma pontuação oficial
da edição, e a causa da diferença na origem ainda não está comprovada.

O repositório aplica o limite à pontuação derivada, inclusive nos baselines
manuais; preserva os valores brutos e protege o arquivamento contra pontuações
acima do limite. O ranking, perfil individual, soma e média usam os dados
persistidos. Novas temporadas exigem confirmação e cadastro do respectivo limite
em services/clan-games-score-policy.ts; não reutilizar automaticamente 10.000.

## Procedimento operacional (somente site)

1. Validar localmente em worktree isolada:
   - `npx --no-install tsc --noEmit`
   - `npx --no-install tsx scripts/test-clan-games-score-cap.ts`
   - `npm run build`
2. Integrar pelo GitHub. Na VPS, preparar o deploy do app **kingsofdoom**, não
   da KODA. Interromper o site antes da correção; verificar também outros
   escritores do SQLite e evitar concorrência com as rotinas de coleta.
3. Confirmar o caminho do banco **data/kings-of-doom.sqlite**. Executar:
   `npx --no-install tsx scripts/reconcile-clan-games-score-cap.ts --dry-run 2026-12 data/kings-of-doom.sqlite`.
   Conferir o plano por clã; se blockedEvents for diferente de zero, não aplicar.
4. Após aprovação do plano, executar o mesmo script com
   `--apply 2026-12 data/kings-of-doom.sqlite /caminho/backup-novo.sqlite`.
   O script exige backup novo, verifica quick_check e o plano da cópia,
   protege a transação e recusa edições encerradas ou com reconciliação iniciada.
5. Repetir dry-run: affectedRows, excessPoints, blockedEvents e affected devem
   indicar zero pendências. Validar build/deploy, reiniciar apenas o site,
   conferir ranking completo, resumo e perfil individual em ambos os clãs
   e repetir a auditoria depois de uma coleta regular. Não republicar releases
   da KODA. Guardar a cópia SQLite para eventual recuperação controlada.

Status: correção preparada; homologação em produção depende das verificações
acima. Não há migração de schema nem alteração de edições anteriores.
