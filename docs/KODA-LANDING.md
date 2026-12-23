# Página pública da KODA

Rotas: `/pt-BR/koda`, `/en/koda`, `/es/koda`. O layout, cabeçalho, rodapé,
roteamento e seletor de idioma existentes permanecem no clash-dashboard.

- `components/koda/landing/{pt-BR,en,es}.json`: conteúdo e comandos localizados;
  manter as três versões em sincronia.
- `landing.css`: estilos restritos à classe `.koda-landing`.
- `runtime.ts`: interações do carrossel, busca de comandos, painéis e cards.
- `cards-*.json` / `themes.json`: exemplos de cards e paletas locais.
- Conteúdo HTML é estático e controlado pelo projeto; não inserir HTML vindo de
  visitantes. Os painéis /jogador e /config são demonstrações isoladas em iframes, sem acesso à API,
  sessão real, bot, alteração de preferências ou contratação. O JSON de exemplo
  usa um catálogo reduzido para demonstração, diferente do catálogo de produção.
- Valores comerciais planejados estão retirados da página pública, sem iniciar cobrança
  ou assinatura. O aviso de projeto independente e o link à política de conteúdo
  de fãs devem permanecer visíveis.
- A página reutiliza as imagens e o contato WhatsApp do portal existente.

## Preços comerciais planejados

Planejamento de referência, não publicado na landing ou em demonstrações. Quando os preços forem divulgados, o idioma da rota selecionará a moeda de exibição, sem geolocalização nem cotação dinâmica.

| Idioma | Moeda | Jogador/mês | Clã/mês | Conta adicional/mês | Grupo adicional/mês |
| --- | --- | --- | --- | --- | --- |
| pt-BR | BRL | R$ 7,90 | R$ 12,90 | R$ 1,90 | R$ 2,90 |
| en | USD | US$ 3.99 | US$ 5.99 | US$ 0.99 | US$ 1.99 |
| es | EUR | 3,99 € | 5,99 € | 0,99 € | 1,99 € |

Adicionais internacionais fixos: USD 0.99 por conta e 1.99 por grupo;
EUR usa os mesmos valores numéricos de USD. Até o anúncio da data de lançamento,
a página e as demonstrações não exibem preços; as capacidades e os recursos
continuam visíveis. Não há processamento de pagamentos.

## Validação local

```sh
node scripts/test-koda-landing.mjs
npx --no-install tsc --noEmit
npm run build
```

O build integral precisa da configuração normal do dashboard, inclusive a API
de Clash para páginas de clãs já existentes. Validar os três idiomas e também
o layout móvel (320, 375, 390 e 430 px), incluindo toques, gesto horizontal
no carrossel, rolagem vertical, campos e diálogos. O deploy é no processo do site, não no bot KODA. Não versionar
arquivos .env nem alterar as credenciais de produção.

## Studio com cards originais (R6)

O site envia somente tipo, TAG, paleta e marca-d'água via POST /api/koda/studio.
O servidor envia a consulta à KODA em 127.0.0.1:3100/internal/studio/card,
autenticada por chave dedicada compartilhada em ~/.config/koda/studio.key
(permissão 0600; nunca no Git). Os dois processos devem executar no mesmo usuário.
É necessário instalar também a atualização do bot antes de publicar o site.
O bot utiliza os mesmos generateAccountCard, generateClanCard e generateRankedCard
dos comandos WhatsApp; a imagem PNG passa sem transformação. Não lê preferências
de grupos privados. Original KODA é a aparência padrão do renderizador; paletas
e marca-d'água do studio são independentes. Os textos do PNG preservam o idioma
atual do renderizador (português); a interface permanece PT/EN/ES.
A Lenda I não faz varredura global de classificação para consultas públicas;
quando a posição não é informada pelo perfil, o card apresenta indisponibilidade.
O bot limita renderizações públicas novas a quatro/minuto, uma simultânea,
somente se a fila de renderização estiver livre, com cache curto e memória limitada.
Não há fallback fictício em erro. Escolha Ver exemplo para prévia offline.
Alterações em paleta/marca-d'água de um card real exigem novo clique em Gerar card.
O proxy reverso deve permitir timeout de até 90 segundos na rota pública
e aplicar rate limiting; não publicar /internal/studio diretamente.

## Personalização demonstrativa (R7)

O Studio gratuito continua gerando somente o estilo original. O atalho
Experimentar personalização Premium conserva a TAG e o tipo da consulta, e
abre o Studio com paletas, marca-d'água e geração PNG no mesmo formulário.
A partir do painel /config, o botão de geração junto à prévia ilustrativa
transfere a paleta sugerida e a marca-d'água para o Studio, sem persistência.
O iframe continua sem acesso direto à rede: a transferência explícita por
mensagem valida a origem da janela, modo ativo e opções permitidas no pai.
Cores livres não são enviadas: o renderizador público aceita apenas paletas
predefinidas. O painel orienta a escolher uma delas antes de gerar o PNG.
Não há novas consultas automáticas; o visitante confirma a geração com TAG.
A ponte R6, suas credenciais e limites permanecem inalterados.
