# KODA — Roadmap

Roadmap oficial de desenvolvimento da KODA.

O roadmap representa a direção planejada do produto.

Itens e prioridades podem mudar conforme testes, uso real e evolução da arquitetura.

A numeração das fases abaixo representa trilhas de produto e não precisa coincidir com a numeração das releases públicas da KODA.

---

# Phase 1 — Foundation

## v0.1 — Core Infrastructure

**Status:** ✅ Implementado

- Node.js + TypeScript

- WhatsApp integration

- SQLite

- grupos autorizados

- administração

- configuração de usuários

- idiomas

- estrutura Clash API

- estrutura de verificação web

- private API

- persistência de sessão do WhatsApp

- implantação inicial em VPS

---

# Phase 2 — Identity

## v0.2 — Player Identity

**Status:** ✅ MVP implementado

Objetivo:

Criar uma identidade confiável entre o usuário do WhatsApp e suas contas do Clash of Clans.

### Player Linking

Implementado:

- \`/linkplayer #TAG\`

- \`/addjogador #TAG\`

- validação através do Clash API Token

- sessões temporárias

- vínculo WhatsApp ↔ Player

- estado \`verified\`

- proteção contra vínculos duplicados

### Player Profile

Implementado:

- \`/profile\`

- \`/perfil\`

- listar contas vinculadas

- identificar conta principal

- mostrar status de verificação

- suportar múltiplas contas

- consultar dados ao vivo do jogador

- mostrar Town Hall

- mostrar vitórias de ataque

### Player Arsenal

Implementado:

- /account

- /conta

- consulta da conta principal vinculada ao usuário

- geração de uma única imagem vertical com o Arsenal completo

- Heróis

- Equipamentos de Herói

- Tropas

- Feitiços

- Máquinas de Cerco

- Pets

- níveis individuais

- destaque visual de itens maximizados

- diferenciação visual de raridade dos Equipamentos de Herói

- renderer em HTML/CSS + Playwright

- renderização em alta resolução

- envio como imagem HD no WhatsApp com sendMediaAsHd: true

- rodapé powered by kingsofdoom.com

- status temporário durante a geração do card

- remoção automática do status após envio bem-sucedido para reduzir poluição no grupo

- fallback de confirmação curta caso a remoção do status falhe

- porcentagem de progressão por seção com contraste visual reforçado

- renderer com retry automático e fallback visual para assets problemáticos

Validação técnica:

- 119 assets catalogados

- 119 arquivos encontrados

- 0 arquivos faltando

### Atualização de Equipamentos

Implementado em 09/10/2026:

- suporte ao novo Equipamento de Herói `Portal Pendant`;
- nome visual PT-BR `Portal Portátil`;
- equipamento do Príncipe Servo / Minion Prince;
- asset incorporado ao catálogo local;
- raridade épica preservada;
- integração automática ao renderer existente do `/arsenal`;
- validação em produção realizada pelo comando `/arsenal`.

### Ranked League

Implementado:

- \`/rank\`

- \`/rankeada\`

- \`/ranked\`

- \`/rankataques\`

- \`/rankdefesas\`

- \`/rankattacks\`

- \`/rankdefenses\`

- visão geral da temporada ranqueada;

- histórico de ataques;

- histórico de defesas;

- pontos, estrelas e destruição;

- cards em HTML/CSS + Playwright;

- envio HD no WhatsApp;

- seleção por conta principal, INDEX ou #TAG vinculada.

Validação em produção:

- visão geral da temporada;

- seleção por INDEX;

- estado sem dados da temporada;

- cards HD da Ranqueada;

- battlelog da Legend I;

- regras de promoção e rebaixamento das ligas semanais.

Pendente:

- posição global da Legend I quando a Clash API não fornece rank no Player endpoint e a posição não pode ser determinada com segurança.

### Account Management

Implementado:

- \`/unlinkplayer #TAG\`

- \`/remjogador #TAG\`

- promoção automática de um novo jogador principal quando necessário

Futuro:

- comando explícito para definir conta principal

- regras adicionais de ownership

- auditoria de vínculos

---

# Phase 3 — Clan Identity

## v0.3 — Clan Linking

**Status:** ✅ MVP implementado

Objetivo:

Permitir que usuários e grupos trabalhem com clãs do Clash of Clans sem misturar identidade pessoal e tracking operacional.

Implementado:

- \`/linkclan #TAG\`

- \`/addcla #TAG\`

- \`/unlinkclan #TAG\`

- \`/remcla #TAG\`

- clãs vinculados ao perfil

- informações básicas do clã

- nível do clã

- vitórias de guerra

Arquitetura:

\`WhatsApp User\`

↓

\`user_clans\`

↓

\`Clash Clan\`

Tracking operacional utiliza estrutura separada:

\`WhatsApp Group\`

↓

\`group_tracked_clans\`

↓

\`Clash Clan\`

### Clan Profile

Implementado:

- \`/clan\`;

- seleção por clã vinculado padrão, INDEX ou #TAG;

- card inicial V1 em HTML/CSS + Playwright;

- envio em HD;

- brasão, nível, membros e liga;

- troféus e Base do Construtor;

- liderança;

- estatísticas de guerra;

- distribuição dos Centros de Vila;

- descrição do clã;

- assets locais TH1–TH18;

- suporte aprimorado a emojis na descrição.

Validação em produção:

- \`/clan\`;

- seleção por INDEX;

- renderer HD;

- distribuição de Town Halls;

- descrição e emojis.

Evolução planejada do card V1:

- assets de categoria/label do clã;

- assets da liga/nível de CWL;

- ampliação dos assets oficiais utilizados no card.

### Clan Administration

Implementado:

- \`/membros\`;

- \`/members\`;

- seleção por clã vinculado padrão, INDEX ou #TAG;

- o clã solicitado precisa permanecer vinculado ao perfil do usuário;

- autorização administrativa baseada no cargo do solicitante no grupo do WhatsApp;

- acesso permitido a administradores e superadministradores do grupo;

- cargo de Líder/Colíder dentro do Clash não é mais requisito de autorização;

- listagem de todos os membros atuais do clã;

- identificação de contas vinculadas;

- identificação de jogadores ainda sem vínculo;

- suporte a vínculos pendentes;

- exibição do telefone completo quando disponível;

- menções reais e clicáveis no WhatsApp;

- múltiplas contas Clash do mesmo telefone em linhas independentes;

- resumo administrativo no cabeçalho;

- até 50 membros em uma única mensagem;

- seção própria em \`/ajudaclash\` / \`/helpclash\`;

- associação administrativa de jogadores pelo \`/config\`;

- associação em lote no formato \`#TAG telefone\`;

- validação da TAG pela Clash API antes de persistir;

- validação do telefone contra participantes do grupo;

- persistência de TAG, nome da conta e telefone;

- distinção entre vínculo administrativo e propriedade verificada;

- reconciliação defensiva de vínculos administrativos ao abrir o \`/config\`.

- remoção manual de vínculo administrativo pelo \`/config\`;

- remoção refletida imediatamente no diretório \`/membros\` / \`/members\`.

Validação já concluída para o diretório:

- listagem completa;

- contatos vinculados;

- jogadores sem vínculo;

- menções clicáveis;

- 50 membros em uma única mensagem.

- remoção de vínculo administrativo validada em produção pelo \`/config\`;

- remoção confirmada em produção pelo \`/membros\` / \`/members\`.

Validação pendente após a mudança de autorização:

- administrador/superadministrador do grupo consegue utilizar \`/membros\`;

- usuário não administrador é bloqueado;

- INDEX e #TAG continuam respeitando apenas os clãs vinculados ao perfil;

- comportamento equivalente em grupo configurado para English.

Futuro:

- clã principal do usuário

- configuração administrativa avançada por grupo

- filtros administrativos do diretório de membros

- ações de acompanhamento de vinculação

---

# Phase 4 — Tracking Engine

## v0.4 — Tracking

**Status:** ✅ MVP implementado

Objetivo:

Criar o motor central de acompanhamento contínuo da Clash API.

Implementado:

- coleta periódica

- Event Monitor

- polling configurável

- proteção contra ciclos sobrepostos

- tratamento isolado de falhas

- tracking de clãs por grupo

- persistência do tracking

- habilitar/desabilitar acompanhamento

- sistema genérico de eventos

- prevenção de notificações duplicadas

- lifecycle básico de eventos \`found\` / \`started\` / \`ended\`

- serviço genérico de menções

- correção do parser de datas do lifecycle utilizando Date.UTC(...)

- preservação da janela de segurança de 20 minutos para eventos started / ended

Comandos implementados:

- \`/track #TAG\`

- \`/seguir #TAG\`

- \`/untrack #TAG\`

- \`/parar #TAG\`

- \`/tracked\`

- \`/seguidos\`

Infraestrutura:

- \`group_tracked_clans\`

- \`event_notifications\`

- \`event_lifecycle_notifications\`

- \`war_details_notifications\`

- estruturas persistentes de archive para Guerra e CWL

- \`event-notification.service.ts\`

- \`war-archive-collector.service.ts\`

- \`war-archive-finalization.service.ts\`

- \`regular-war-reconciliation.service.ts\`

- \`cwl-archive-collector.service.ts\`

- \`cwl-archive-finalization.service.ts\`

- \`player-mention.service.ts\`

Futuro:

- snapshots genéricos

- histórico persistente de mudanças

- alteração de troféus

- alteração de Town Hall

- doações

- mudanças no clã

- \`/trackstatus\`

---

# Phase 5 — War Intelligence

## v0.5 — Clan Wars

**Status:** 🟡 MVP avançado de monitoramento implementado

Objetivo:

Transformar dados de guerra em informação útil dentro do WhatsApp.

Implementado:

- guerra atual

- participantes

- ataques realizados

- ataques restantes

- estrelas

- participação

- tempo restante

- identificação de jogadores pendentes

- menções reais de WhatsApp para jogadores vinculados

- alertas automáticos

- deduplicação por guerra e janela

- base de lifecycle \`started\` / \`ended\`

- resultado final

- proteção contra notificações retroativas após deploy/restart

- \`/guerra\` / \`/war\` para consulta sob demanda da guerra atual

- seleção do clã por padrão, \`INDEX\` ou \`#TAG\` vinculada

- \`/detalhesguerra\` / \`/wardetails\` para visão detalhada da guerra

- participantes dos dois clãs na visão detalhada

- ataques realizados por jogador

- melhores defesas por jogador

- persistência de snapshots de guerras normais

- persistência de clãs, membros e ataques associados à guerra

- reconciliação de guerras anteriores entre ciclos do Event Monitor

- finalização histórica quando a Clash API entrega explicitamente \`warEnded\`

- estado intermediário de finalização para guerras cujo encerramento não pôde ser observado diretamente

- opção configurável para envio automático dos detalhes completos ao término da guerra

- deduplicação independente dos detalhes automáticos por grupo, clã e guerra

- opção configurável para suspender @menções quando o clã já atingiu uma guerra perfeita

- preservação dos nomes, TAGs e ataques restantes quando as @menções de guerra perfeita são suspensas

Alertas:

- início do evento

- 12h

- 6h

- 3h

- 1h

- encerramento com resultado

Validação:

- alertas de 12h / 6h / 3h / 1h validados em produção

- menções reais validadas em produção

- identificado e corrigido erro no parser de datas que podia impedir o envio de started / ended

- lifecycle de Guerra normal com \`found\`, \`started\` e \`ended\` validado em produção

Ainda planejado:

- consulta do histórico persistente de guerras

- desempenho individual histórico

- \`/warstats\`

- estatísticas agregadas por jogador

- estatísticas agregadas por clã

---

# Phase 6 — CWL Intelligence

## v0.6 — Clan War League

**Status:** ✅ MVP operacional implementado

Objetivo:

Acompanhar automaticamente a Clan War League e oferecer consulta manual da temporada, das rodadas, das escalações e do estado atual diretamente no WhatsApp.

Implementado:

- consulta do grupo atual da CWL

- temporada atual

- clãs participantes

- rodadas

- \`warTags\`

- descoberta da guerra ativa do clã acompanhado

- consulta individual da guerra da CWL

- identificação da rodada

- orientação correta do lado do clã

- ataques faltantes

- menções reais de WhatsApp

- alertas automáticos

- deduplicação por \`warTag\`

- suporte a English e Português do Brasil

- separação entre guerra ativa, última guerra encerrada e próxima guerra em preparação

- prioridade para \`inWar\`

- base de lifecycle para início e encerramento da rodada

- proteção contra temporada histórica de CWL retornada fora da janela atual

- validação defensiva da temporada antes de emitir CWL encontrada

- persistência de snapshots da CWL

- base de archive persistente para guerras, clãs, membros e ataques da CWL

- serviço de finalização dos snapshots persistidos

### Consulta manual

Implementado:

- \`/cwl\`

- \`/liga\`

- consulta do estado atual da temporada

- identificação da rodada atual

- clã acompanhado e adversário

- estrelas

- destruição

- ataques realizados

- tempo restante

- liga de guerra atual

- lista de ataques do clã

- suporte aos modificadores especiais das ligas Titan e Lendária

### Rodadas da CWL

Implementado:

- \`/cwlround\`

- \`/rodadaliga\`

- seleção da rodada

- card HD em HTML/CSS + Playwright

- brasões dos dois clãs

- estado da guerra

- tempo restante

- placar de estrelas

- destruição

- ataques realizados

- distribuição dos Centros de Vila das duas escalações

- assets locais de Town Hall

- tradução PT-BR / English

- identidade visual alinhada ao \`/rank\`

- apresentação dos modificadores especiais quando aplicáveis

### Escalação automática

Implementado:

- envio automático da escalação quando a rodada entra em \`started\`;

- jogadores ordenados por \`mapPosition\`;

- integração com \`player-mention.service.ts\`;

- @menções reais para jogadores vinculados;

- deduplicação pelo lifecycle existente;

- configuração independente no \`/config\` para ativar ou desativar a escalação e as @menções sem desligar o aviso de início da rodada.

Alertas:

- início da rodada

- 12h

- 6h

- 3h

- 1h

- encerramento da rodada com resultado

Validação em produção:

- descoberta da rodada ativa corrigida e validada;

- correção do caso em que \`preparation\` escondia a rodada atual em \`inWar\`;

- alerta de 12h validado com a \`warTag\` correta;

- \`/liga\` validado;

- \`/rodadaliga\` validado;

- card HD da rodada validado;

- modificadores de Lendária validados;

- escalação automática validada em rodada real;

- @menções da escalação validadas em rodada real;

- opção de desativar escalação e @menções validada pelo \`/config\`.

### Grupo da CWL

Implementado:

- `/grupoliga`;
- `/cwlgroup`;
- todos os clãs da chave atual;
- brasões reais;
- roster completo inscrito na CWL;
- distribuição de Centros de Vila por clã;
- seleção por clã padrão, `INDEX` ou `#TAG`;
- card HD validado em produção.

### Detalhes da rodada

Implementado:

- `/detalhesliga`;
- `/cwldetails`;
- rodada atual automática quando `#RODADA` não é informada;
- consulta de rodada específica com `#RODADA`;
- seleção por clã padrão, `INDEX` ou `#TAG`;
- ataques e defesas individuais;
- placar, destruição e ataques utilizados;
- card HD com placar centralizado;
- rodadas atuais e históricas validadas em produção.

### Classificação da CWL

Implementado:

- `/rankingliga`;
- `/cwlranking`;
- classificação atual do grupo;
- estrelas, destruição e guerras disputadas;
- zonas de promoção e rebaixamento;
- card HD;
- validação em produção durante temporada ativa.

### Automações de encerramento

Implementado:

- configuração para detalhes automáticos após resultado final de cada rodada;
- configuração para ranking final automático ao concluir a última rodada;
- deduplicação independente para o ranking final;
- controles no `/config`.

Validação pendente:

- disparo dos detalhes automáticos em uma transição natural futura;
- disparo do ranking final ao término real da temporada.

### Visão geral completa da rodada

Implementado em 09/10/2026 para `/rodadaliga` / `/cwlround`:

- exibição de **todos os confrontos da rodada da chave atual da CWL**;
- seleção por clã padrão, `INDEX` ou `#TAG` preservada para identificar a chave/temporada;
- sem `#RODADA`, utilização automática da rodada atual;
- com `#RODADA`, consulta de rodada específica;
- clãs, brasões, estrelas, destruição, ataques utilizados e estado da guerra em cada confronto;
- destaque visual do confronto do clã selecionado;
- asset da liga atual no cabeçalho;
- identidade visual alinhada ao tema compartilhado dos cards da KODA;
- remoção da responsabilidade de escalações e distribuição de Centros de Vila do `/rodadaliga`.

Validação em produção concluída:

- rodada atual;
- rodada específica com `#RODADA`;
- seleção de outro clã;
- rodada em batalha;
- rodada encerrada;
- quatro confrontos da chave;
- destaque do confronto selecionado.

Objetivo de produto consolidado:

```text
/grupoliga
→ composição da chave

/rodadaliga
→ visão geral de todos os confrontos da rodada

/detalhesliga
→ detalhes jogador a jogador de uma guerra

/rankingliga
→ classificação da chave
```

### @menções inteligentes da escalação

Implementado em 09/10/2026:

- rodada 1: mencionar todos os jogadores escalados e vinculados;
- rodada 2 em diante: mencionar somente jogadores da escalação atual que **não participaram da rodada anterior**;
- comparação obrigatoriamente por TAG do jogador;
- a mensagem de escalação continua listando todos os titulares atuais;
- somente a lista efetiva de @menções é filtrada;
- se a rodada anterior não puder ser consultada ou validada com segurança, a KODA menciona **todos os jogadores elegíveis da escalação atual**;
- preservada a configuração `cwlRoundLineupMentionsEnabled`.

Validação pendente:

- confirmar a nova filtragem de @menções em uma transição natural para a próxima rodada da CWL.

### Correção de /detalhesliga

Validado em produção em 09/10/2026:

- numeração visual dos jogadores normalizada de `1` a `15` em guerra 15 x 15;
- posições internas de ataque e defesa continuam usando os dados originais da Clash API.

Ainda planejado:

- \`/cwlstats\`

- desempenho individual consolidado

- consulta e inteligência sobre o histórico persistido

- validação dos modificadores em um clã Titan real

- refinamentos futuros da posição global da Legend I no módulo Ranqueado

# Phase 7 — Raid Weekend

## v0.7 — Clan Capital

**Status:** ✅ Core operacional implementado em 21/10/2026

Objetivo:

Transformar a Raid Weekend em um evento acompanhado continuamente pela KODA, com consulta sob demanda, histórico persistente, alertas automáticos e rastreamento de contribuição de Capital Gold.

Implementado:

- consulta da Raid Weekend atual e recente;
- `/raid` / `/raide`;
- seleção por clã vinculado padrão, `INDEX` ou `#TAG`;
- consulta histórica por índice e data;
- suporte PT-BR / English;
- ataques usados;
- ataques possíveis;
- ataques restantes;
- Capital Gold saqueado;
- distritos destruídos;
- participantes ordenados por Capital Gold;
- membros atuais ainda sem ataque exibidos como `0/5`;
- preservação histórica de participantes que deixam o clã durante o evento;
- reconciliação com a composição atual do clã;
- snapshot persistente por evento e jogador;
- archive de Raid Weekend em SQLite;
- integração com o Event Monitor existente, sem worker paralelo;
- coleta por clã único em cada ciclo do monitor;
- polling operacional de aproximadamente 5 minutos;
- janela de segurança de 20 minutos para lifecycle de início e encerramento;
- captura do estado final após mudança da API para `ended`.

Persistência:

- `raid_weekends`;
- `raid_weekend_members`;
- `raid_capital_contributions`;
- identidade do evento por clã + `start_time`;
- preservação de membros atuais e participantes históricos;
- deduplicação persistente de notificações por grupo, clã, evento e estágio.

Contribuição de Capital Gold:

- `/capitalraide`;
- `/raidcapital`;
- `clanCapitalContributions` tratado como contador cumulativo;
- primeiro valor observado no evento utilizado como baseline;
- maior valor observado preservado;
- contribuição do evento calculada por `max_observed_total - baseline_total`;
- regressões do valor cumulativo não reduzem o maior valor conhecido;
- contribuições individuais coletadas somente enquanto a Raid está `ongoing`;
- dados anteriores ao primeiro snapshot da KODA não são inventados retroativamente.

Alertas automáticos:

- início da Raid Weekend;
- sexta-feira às 18h;
- sábado às 18h;
- domingo às 12h;
- domingo às 18h;
- segunda-feira às 00h;
- resumo final;
- modo agressivo opcional com lembretes a cada 1 hora;
- @menções reais para jogadores vinculados que ainda possuem ataques disponíveis;
- lembrete oficial tem prioridade sobre o modo agressivo na mesma hora;
- estágios desabilitados no `/config` não consomem deduplicação.

`/config`:

- controle independente para início da Raid Weekend;
- controle independente para sexta-feira às 18h;
- controle independente para sábado às 18h;
- controle independente para domingo às 12h;
- controle independente para domingo às 18h;
- controle independente para segunda-feira às 00h;
- controle independente para resumo final;
- controle independente para lembretes agressivos;
- lembretes agressivos desabilitados por padrão.

Validação concluída em 21/10/2026:

- `/raide` com evento recente;
- formato compacto de participantes;
- jogadores atuais sem participação exibidos em sequência própria;
- seleção de outro clã;
- consulta histórica por data;
- consulta histórica por índice;
- comportamento defensivo de `/capitalraide` quando não existe snapshot histórico de contribuição;
- seção completa de Raid Weekend no `/config`;
- compilação com `npx tsc --noEmit`;
- deploy em produção;
- inicialização do Event Monitor após deploy.

Limitação histórica conhecida:

- Raids anteriores à implantação do collector não possuem participação e contribuição reconstruíveis quando esses dados já não estão presentes na Clash API;
- a KODA preserva daqui em diante os snapshots que observar durante os eventos.

Validação pendente em evento real futuro:

- alerta automático de início;
- sexta-feira às 18h;
- sábado às 18h;
- domingo às 12h;
- domingo às 18h;
- segunda-feira às 00h;
- modo agressivo;
- @menções automáticas de ataques pendentes;
- resumo final após transição natural para `ended`;
- baseline e deltas reais de Capital Gold durante um evento completo.

---

# Phase 8 — Clan Games

## v0.8 — Clan Games

**Status:** 🟡 Implementado e validado localmente em 13/12/2026; release pública v0.20.0 preparada, deploy e homologação real pendentes.

Objetivo:

Acompanhar participação e progresso dos jogadores nos Jogos do Clã.

Implementado:

- `/jogosdocla` / `/clangames`: consulta integral em texto durante o evento e ranking HD de edição finalizada;
- seleção de clã vinculado padrão, `INDEX` ou `#TAG`; histórico por `#MM-AAAA` / `#MM-YYYY`;
- calendário mensal automático, dia 22 às 05h até dia 28 às 05h (Brasília); baseline dia 22 às 04h, 04h30 e 04h50;
- worker independente, roster a cada 60 segundos e coleta geral de pontuação a cada 15 minutos como cadências-alvo;
- reconciliação a cada 10 minutos, histórico SQLite e preservação de contribuições atribuídas a jogadores que saíram;
- deltas de `Games Champion`, deduplicação e tratamento conservador de cobertura parcial, pontuação desconhecida e atribuição ambígua;
- fila exclusiva da API com concorrência configurável, prioridade de roster, backoff e métricas;
- `/config` / `/settings`: meta individual, notificações independentes, menções, resumo e ranking final; modo agressivo na última posição;
- avisos de início, dias 22–26 às 18h, dia 27 às 12h e 18h, dia 28 às 00h; agressivos opcionais a cada hora durante o evento ativo enquanto habilitados, com prioridade do aviso normal na mesma hora;
- automações de mensagem desativadas por padrão; meta zero desativa cobranças;
- renderer HD compartilhado, brasão quando disponível, pontuação sem teto da meta, menus e aliases PT-BR/EN.

Direção técnica consolidada:

- Acompanhamento dos clãs seguidos pelos grupos aprovados, deduplicado por TAG; sem dependência de runtime ou SQLite compartilhado com o site.
- Worker independente do Event Monitor, reutilizando o serviço de menções e a infraestrutura central de renderização.
- A conquista cumulativa não é pontuação oficial da edição; histórico anterior à coleta não é reconstruído artificialmente.

Validação local concluída:

- TypeScript, Git, sete testes de regressão e renderização PT-BR/EN com 50 jogadores fictícios.

Pendente:

- deploy controlado e validação dos comandos, painel, persistência e transporte HD na VPS;
- homologação durante evento real, inclusive baseline, visitantes, capacidade da API, cadência, alertas, menções e encerramento;
- especificação e critérios de aceite em `SPRINT-BRIEF.md`.

---

# Phase 9 — Smart Notifications

## v0.9 — Notifications

**Status:** 🟡 Base avançada implementada

Princípio:

Tracking observa.

Notifications decide quando comunicar.

Base já implementada:

- serviço genérico de notificações

- deduplicação

- deduplicação de lifecycle

- estrutura \`event_lifecycle_notifications\`

- idioma operacional do grupo

- serviço genérico de menções \`player-mention.service.ts\`

- menções reais por telefone + LID

- alertas por janela de tempo

- suporte inicial a \`war\`

- suporte inicial a \`cwl\`

- lifecycle \`started\` / \`ended\`

- resultado final de Guerra/CWL

- proteção contra notificações retroativas

- correção do parser de datas do lifecycle para o formato YYYYMMDDTHHMMSS.000Z

- sistema de notificações de release por grupo aprovado

- deduplicação de release por group_id + version

- idioma da notificação de release conforme configuração do grupo

- envio automático da release atual após o WhatsApp entrar em ready

- consulta manual de novidades através de /novidades / /whatsnew

- modo administrativo de manutenção para grupos aprovados

- deduplicação de avisos de manutenção por ciclo e grupo

- reconciliação de manutenção ativa após restart

- comandos privados \`/maintenance on\`, \`/maintenance status\` e \`/maintenance off\`

- \`/config\` para administração das preferências operacionais do grupo

- idioma operacional configurável por administrador do grupo

- controles individuais de Guerra normal para \`found\`, \`started\`, 12h, 6h, 3h, 1h e \`ended\`

- preferências de Guerra preservadas como habilitadas por padrão para grupos existentes

- notificações desabilitadas são ignoradas sem consumir a deduplicação de envio

- painel web temporário e de uso único para /config

- controles individuais de CWL para descoberta, início de rodada, 12h, 6h, 3h, 1h e resultado da rodada

- controle independente da escalação automática e das @menções no início da rodada da CWL

- escalação automática da CWL vinculada ao lifecycle \`started\` sem consumir notificações quando desativada

- entrega privada do /config compatível com usuários @lid

- rota pública kingsofdoom.com/cocbot/config/... integrada ao servidor privado do COC Bot

- resumo das alterações do /config enviado ao próprio grupo após o salvamento

- proteção contra temporada histórica de CWL antes de notificações automáticas

- configuração opt-in para suspender @menções em guerra perfeita

- configuração opt-in para envio automático dos detalhes completos ao término da guerra

- deduplicação independente do envio automático de detalhes de guerra

- configurações opcionais novas preservadas como desabilitadas por padrão para grupos existentes

- boas-vindas automáticas para novos participantes através de \`group_join\`

- onboarding restrito a grupos aprovados

- preferência \`welcome_new_members_enabled\` configurável pelo \`/config\`

- boas-vindas opt-in e desabilitadas por padrão

- idioma das boas-vindas conforme configuração operacional do grupo

- apresentação inicial dos comandos \`/language\`, \`/addjogador\`, \`/addcla\`, \`/perfil\` e menus de ajuda

- apresentação das @menções dos lembretes de Guerra alinhada ao padrão visual de \`/membros\`

- comandos \`/seguir\`, \`/track\`, \`/parar\`, \`/untrack\`, \`/seguidos\` e \`/tracked\` submetidos à governança administrativa do grupo

- associação administrativa em lote de jogadores pelo \`/config\`

- validação individual de TAG e telefone antes da persistência

- \`group_player_associations.player_name\` para apresentação humana dos vínculos

- enriquecimento progressivo de nomes para vínculos antigos

- reconciliação defensiva de participantes para remover somente vínculos comprovadamente obsoletos

- sessão do \`/config\` com janela de 10 minutos iniciada na primeira abertura e renovada apenas por ação administrativa real

- suporte operacional a Raid Weekend no Event Monitor existente
- deduplicação persistente específica em `raid_notifications`
- alertas de início, horários programados, resumo final e modo agressivo opcional
- controles independentes da Raid Weekend no `/config`
- @menções de jogadores com ataques pendentes
- prioridade do lembrete oficial sobre o agressivo na mesma hora

Infraestrutura adicionada:

- release_notifications

- src/releases/current-release.ts

- src/releases/release-notification.service.ts

- src/commands/whats-new\.command.ts

- maintenance_state

- maintenance_notifications

- src/maintenance/maintenance.service.ts

- \`src/groups/group-config.service.ts\`

- \`src/groups/group-admin.service.ts\`

- \`src/commands/config.command.ts\`

- \`src/groups/group-config-session.service.ts\`

- \`src/http/server.ts\`

Validação:

- lifecycle de Guerra normal com estágios \`found\`, \`started\` e \`ended\` validado em produção

- modo de manutenção validado em produção

- entrega privada do \`/config\` validada em produção

- abertura pública do painel \`/config\` validada em produção

- salvamento do painel e encerramento da sessão de uso único validados em produção

- proteção contra temporada histórica de CWL validada em produção

- alterações finais compiladas com \`npx tsc --noEmit\`

- retorno ao grupo da alteração da preferência de boas-vindas pelo \`/config\` validado em produção

- nova preferência de boas-vindas validada no painel \`/config\`

- persistência da preferência de boas-vindas validada em produção

- evento \`group_join\` validado com participante real

- envio automático das boas-vindas validado em produção

- escalação automática da CWL com @menções validada em produção

- desligamento independente da escalação/@menções da CWL validado pelo \`/config\`

- remoção de vínculo administrativo pelo \`/config\` validada em produção e confirmada pelo \`/membros\`

Validação pendente:

- validar o ciclo completo de lifecycle em CWL

- validar \`/config\` com usuário não administrador

- validar cada controle de notificação de Guerra normal em transições reais

- validar cada controle de notificação de CWL em transições reais

- validar em produção \`/guerra\` / \`/war\`

- validar em produção \`/detalhesguerra\` / \`/wardetails\`

- validar em guerra real a suspensão configurável de @menções após guerra perfeita

- validar em guerra real o envio automático dos detalhes após \`warEnded\`

- validar persistência e finalização do archive de Guerra no ambiente da VPS

- validar persistência e finalização do archive de CWL no ambiente da VPS

Planejado:

- mudança de rodada da CWL como evento explícito

- Clan Games

- saída de membro

- eventos importantes do clã

- configuração avançada por clã acompanhado

- horários silenciosos

- políticas inteligentes de prioridade e agrupamento de alertas

---

# Phase 10 — Player Intelligence

## v0.10 — Player History

**Status:** ⏳ Planejado

Planejado:

- histórico do jogador

- progressão

- Town Hall

- troféus

- doações

- participação em guerras

- CWL

- Raid Weekend

- Clan Games

- consistência

- atividade

- desempenho histórico

---

# Phase 11 — Clan Intelligence

## v0.11 — Clan Analytics

**Status:** ⏳ Planejado

Planejado:

- evolução do clã

- retenção

- movimentação de membros

- atividade

- guerras

- CWL

- Raid Weekend

- Clan Games

- rankings internos

- métricas históricas

- tendências

- alertas de comportamento

---

# Phase 12 — Bot Information

## v0.12 — Product Information

**Status:** 🟡 Parcialmente implementado

### /novidades / /whatsnew

Implementado:

- exibir a versão atual

- exibir o título da release

- exibir as principais novidades

- exibir melhorias e correções

- consulta manual disponível a qualquer momento

- anúncio automático uma única vez por versão em cada grupo aprovado

### Release Notifications

Implementado:

- definição central da release atual em src/releases/current-release.ts

- persistência de envio em release_notifications

- deduplicação por group_id + version

- idioma da mensagem conforme configuração do grupo

- envio após o evento ready do WhatsApp

### /roadmap

Planejado:

- exibir dentro do WhatsApp a versão atual

- fase atual

- próximos recursos

### /releases

Planejado:

- histórico resumido de versões

- principais mudanças por release

Os arquivos:

- docs/ROADMAP.md

- docs/RELEASES.md

permanecem como fonte oficial das informações de produto.

---

# Core UX — Menu privado e navegação

**Status:** ✅ Revisão implementada e validada em produção em 22/10/2026

Objetivo:

Tornar o fluxo privado da KODA previsível, evitando estados residuais, opções ambíguas e retornos inconsistentes entre menu principal, serviços comerciais e suporte.

Implementado:

- remoção de `0️⃣ Menu principal` da própria tela principal;
- `/idioma` e `/language` visíveis e acessíveis no fluxo privado;
- estados explícitos de submenu para `add_group`, `walls`, `walls_delivery` e `donation_bot`;
- navegação previsível entre menu principal, upgrade de muros, explicação e contratação;
- etapas explicativas alteradas para `Passo 1...8` / `Step 1...8`, evitando que instruções pareçam opções selecionáveis;
- em `Como funciona`, `1️⃣ Contratar` representa ação real;
- `0️⃣` em `Como funciona` retorna à tela de preços/opções de muros;
- entradas inválidas em submenus recebem orientação curta sem repetir telas inteiras;
- troca de idioma limpa estado anterior do submenu privado;
- cancelamento do fluxo comercial retorna ao menu principal;
- cancelamento do suporte retorna ao menu principal;
- fluxo equivalente em PT-BR e English;
- padronização textual para `a KODA` e `/idioma`.

Validação isolada:

- adicionar KODA ao grupo;
- retorno ao menu principal;
- menu de muros;
- tela `Como funciona`;
- contratação iniciando o fluxo comercial;
- bot de doações mantendo estado próprio;
- suporte acionando fluxo específico;
- entradas inválidas mantendo o estado correto;
- fluxo inglês validado.

Validação em produção concluída em 22/10/2026:

- primeiro contato privado testado com usuário sem idioma selecionado;
- primeira mensagem exibiu uma única vez o seletor bilíngue de idioma;
- escolha `2` aplicou Português (Brasil) uma única vez;
- confirmação de idioma enviada uma única vez;
- menu principal enviado uma única vez após a escolha;
- nenhuma duplicação de resposta observada no fluxo;
- estado persistente de idioma confirmado por `user_settings.language_selected = 1`;
- navegação posterior permaneceu no idioma selecionado.

Acompanhamento residual:

- continuar observando regressões de navegação causadas por replays do WhatsApp;
- confirmar em uso prolongado que cancelamentos de suporte e comercial permanecem retornando ao menu principal.

---

# Near-Term Priorities

**Atualização de prioridade — 12/12/2026:** a próxima sprint é Jogos do Clã (Phase 8). As prioridades listadas abaixo são históricas/backlog, não autorização para abrir frentes simultâneas. A manutenção da VPS foi concluída; o resgate do Facebook Collector foi consolidado no Git, mas seu aceite integral permanece não demonstrado. O brief anterior está preservado em `SPRINT-BRIEF-FACEBOOK-20261123.md`.

Próximas prioridades recomendadas no planejamento anterior:

**P0 (alta prioridade, próxima atualização comercial):** conciliação e ciclo de vida de cobranças Pix Mercado Pago; verificar `pending` prolongado, expiração/cancelamento externo, sincronização idempotente por webhook e consulta periódica, e fluxo administrativo seguro para cobrança já gerada. Não interrompe a sprint atual de Content Collector. Ver seção “P0 — Conciliação de Pix e cancelamento seguro”.

1. acompanhar a **produção assistida do Bot de Doações**, observando fila FIFO com múltiplos clientes, expiração natural das reservas de 24h, pagamentos rejeitados/cancelados e restart durante oportunidade reservada;

2. concluir a limpeza pós-homologação do Bot de Doações: remover logs temporários de diagnóstico, desativar `KODA_COMMERCIAL_TEST_MODE` quando os testes administrativos terminarem e retirar o modo de manutenção após o smoke test final;

3. acompanhar nos próximos dias o novo fluxo do menu privado da KODA e confirmar ausência de regressões de navegação;

4. validar a Raid Weekend na próxima execução natural: início, lembretes programados, modo agressivo, @menções e resumo final;

5. observar durante uma Raid completa o baseline e os deltas reais de `clanCapitalContributions`;

6. validar na próxima transição natural de rodada a filtragem inteligente de @menções da escalação CWL;

7. validar o disparo automático de `/detalhesliga` ao término natural de uma rodada e o ranking final ao término real da temporada;

8. concluir `/cwlstats` com visão consolidada da temporada;

9. validar os modificadores da CWL em um clã Titan real;

10. validar persistência e finalização dos archives de Guerra e CWL na VPS;

11. validar em guerra real a suspensão configurável de @menções após guerra perfeita;

12. validar em guerra real o envio automático dos detalhes após `warEnded`;

13. evoluir o card V1 de `/clan` com assets de categoria/label e liga/nível de CWL.

# Future

Recursos a serem avaliados após estabilização do core:

- dashboards web da KODA

- painel administrativo

- gerenciamento de grupos via web

- evolução do onboarding de novos participantes

- detecção e automação de saída de participantes

- permissões avançadas

- roles

- sistema de liderança

- automações de guerra

- recomendações baseadas em desempenho

- ranking interno

- integração com múltiplos clãs

- inteligência histórica

- relatórios automáticos

- sistema de eventos extensível

- API própria da KODA

- histórico persistente de CWL

- histórico persistente de guerras

- métricas de consistência

- recomendações baseadas em performance

- lifecycle genérico para novos tipos de evento

- expansão dos cards visuais em alta definição para novos módulos

- evolução do card V1 de clã com assets de categoria/label e liga/nível de CWL

- histórico de releases consultável dentro do WhatsApp

- automação de release notes a partir do processo de publicação

- health check da sessão WhatsApp / LocalAuth

- estratégia de recuperação segura da sessão após mudanças do WhatsApp Web

---

# Product Principle

A KODA deve evoluir em três camadas:

**Observe → Understand → Act**

### Observe

Coletar dados confiáveis do Clash of Clans.

### Understand

Transformar dados em histórico, contexto e inteligência.

### Act

Entregar informações, alertas e automações úteis dentro do WhatsApp.

---

# Prioridade imediata — Estabilidade do Renderer e Fluxo Comercial

## Renderer Stability & Memory Protection

**Status:** ✅ Implementado localmente — deploy e validação de produção pendentes

Objetivo:

- impedir que múltiplos cards HD abram Chromiums pesados simultaneamente;
- proteger a sessão persistente do WhatsApp contra novos eventos de OOM;
- centralizar a execução Playwright em uma única camada controlada.

Implementado no candidato de release:

- serviço central `src/cards/playwright-renderer.service.ts`;
- fila global de renderização;
- `concurrency = 1`;
- timeout global controlado;
- `renderId` para rastreabilidade;
- logs de início, fim, falha e memória;
- `memory guard` antes de iniciar nova renderização pesada;
- liberação de recursos em sucesso, erro e timeout;
- retries sequenciais, sem browsers concorrentes para a mesma solicitação;
- migração dos renderers:
  - Arsenal / conta;
  - CWL Round;
  - CWL Details;
  - CWL Group;
  - CWL Ranking;
  - Ranked;
- teste isolado de concorrência preparado.

Pendente de produção:

- validar fila com solicitações reais próximas;
- observar quantidade de processos Chromium;
- comparar RAM antes, durante e após renderizações;
- validar Arsenal e cards CWL sem regressão;
- adicionar e validar 2 GiB de swap na VPS como proteção complementar.

## Serviço comercial — Upgrade de muros

**Status:** ✅ Funcional e validado em produção

O escopo evoluiu além do submenu originalmente planejado. A KODA agora possui um fluxo comercial transacional completo para upgrade de muros.

### Análise da vila

Fluxo implementado:

```text
cliente escolhe o serviço
↓
KODA explica o uso do JSON da vila
↓
cliente exporta o JSON pelo Clash of Clans
↓
KODA identifica CV, quantidade e níveis dos muros
↓
KODA calcula apenas os upgrades realmente necessários
↓
orçamento proporcional
```

Caminho informado ao cliente:

```text
Configurações
→ Mais configurações
→ Exportação de dados
→ Exportar dados da vila em formato JSON
```

Regras:

- a KODA não solicita senha;
- a KODA não solicita código de verificação;
- a KODA não solicita acesso à conta;
- o JSON é utilizado para identificar a situação atual dos muros e calcular o orçamento;
- pedidos podem conter múltiplas etapas de upgrade;
- itens do pedido são persistidos individualmente em `commercial_order_items`.

### Preços-base BRL

| Centro de Vila | Upgrade completo |    Valor |
| -------------- | ---------------- | -------: |
| CV18           | Muros 18 → 19    | R$ 50,00 |
| CV17           | Muros 17 → 18    | R$ 40,00 |
| CV16           | Muros 16 → 17    | R$ 35,00 |
| CV15           | Muros 15 → 16    | R$ 25,00 |
| CV14           | Muros 14 → 15    | R$ 20,00 |
| CV13           | Muros 13 → 14    | R$ 15,00 |
| CV12           | Muros 12 → 13    | R$ 10,00 |

A cobrança é proporcional à quantidade de muros que ainda precisa de cada upgrade.

Exemplo real validado localmente em 15/10/2026:

```text
CV18
325 muros encontrados
117 muros no nível 18
208 muros no nível 19
↓
117 muros precisam de 18 → 19
↓
orçamento proporcional: R$ 18,00
```

### USD

A tabela em USD continua disponível como referência comercial no primeiro contato.

O checkout PIX automatizado, porém, opera em **BRL**, independentemente do idioma da conversa.

Isso evita tentar criar uma cobrança PIX em USD.

### Mercado Pago / PIX

**Status:** ✅ Implementado e validado em produção com cobrança real, webhook autenticado e transição automática do pedido.

Fluxo:

```text
pedido criado
↓
cliente informa e-mail do pagador
↓
KODA cria cobrança PIX
↓
copia e cola + link de pagamento
↓
Mercado Pago confirma
↓
pedido: waiting_payment → waiting_execution
```

Implementado:

- Payments API `/v1/payments`;
- `MERCADO_PAGO_ACCESS_TOKEN`;
- webhook público `https://kingsofdoom.com/koda/mercadopago`;
- validação HMAC através de `MERCADOPAGO_WEBHOOK_SECRET`;
- `X-Idempotency-Key`;
- persistência da chave **antes** do POST externo;
- reutilização da mesma chave em retry após timeout;
- associação do Payment ID ao pedido;
- consulta manual pelo cliente através de `1 — Verificar pagamento`;
- sincronização por webhook;
- deduplicação persistente de notificações;
- pagamento aprovado move o pedido para `waiting_execution`;
- cancelamento local não invalida silenciosamente um PIX já criado.

### Grupo seguro de atendimento

**Status:** ✅ Implementado e validado em produção

Após pagamento aprovado:

```text
pagamento confirmado
↓
cliente recebe orientação privada
↓
KODA cria "KODA • Atendimento"
↓
tenta incluir cliente + ADMIN_NOTIFY_NUMBER
↓
confirma participantes reais
↓
cliente + equipe presentes?
├─ não → nenhum dado do pedido é publicado
│        lembretes automáticos
└─ sim → dados do pedido liberados no grupo
```

Regras implementadas:

- `ADMIN_NOTIFY_NUMBER` representa o responsável humano incluído no grupo;
- nome inicial neutro: `KODA • Atendimento`;
- `autoSendInviteV4` desabilitado no caminho crítico devido a incompatibilidade real do WhatsApp Web;
- detecção do `403` de privacidade mesmo com identidade alternando entre `@lid` e telefone;
- geração de link explícito `https://chat.whatsapp.com/...` pela própria KODA;
- instrução privada para o cliente entrar pelo link;
- dados comerciais não são enviados antes de cliente e equipe estarem presentes;
- resolução defensiva de IDs `@lid` / telefone;
- persistência em `commercial_service_groups`;
- proteção contra criação duplicada de grupo;
- proteção contra envio duplicado dos dados;
- evento `group_join` permite liberação imediata;
- worker periódico reconcilia pedidos após restart ou perda de evento;
- lembretes ao cliente em 10 min, 1 h, 6 h e 24 h;
- após 24 h, `ADMIN_NOTIFY_NUMBER` recebe alerta para contato manual;
- pedido pago não é cancelado automaticamente se o cliente não entrar no grupo;
- atendimento permanece reservado até a entrada do cliente.

### Validação local concluída

Executado com sucesso:

- `npx tsc --noEmit`;
- JSON real da vila;
- orçamento proporcional;
- pedido com múltiplas etapas;
- transições `pending → approved → waiting_execution → in_progress → completed`;
- handler comercial;
- validação de assinatura do webhook;
- fluxo completo PIX com mock;
- persistência da idempotency key antes do POST;
- retry reutilizando a mesma idempotency key;
- deduplicação da confirmação;
- grupo comercial com bloqueio por privacidade;
- ausência de dados no grupo incompleto;
- liberação dos dados após cliente + equipe presentes;
- repetição de `group_join` sem duplicar mensagem.

### Estado de produção em 19/10/2026

Validado de ponta a ponta:

- cobrança PIX real;
- confirmação real no Mercado Pago;
- webhook autenticado;
- transição para `waiting_execution`;
- criação real do grupo comercial;
- imagem padrão do atendimento;
- cliente + responsável humano presentes;
- promoção administrativa do responsável;
- `/iniciar`;
- `/entregue`;
- confirmação do cliente;
- avaliação e comentário;
- fechamento do grupo;
- proteção contra reconfiguração repetida;
- reconciliação persistente por worker.

Refinamentos atuais do serviço comercial:

- ✅ fallback explícito de link de grupo quando a privacidade bloqueia inclusão automática;
- ✅ pedido pago preservado sem expiração por ausência do cliente;
- ✅ reconciliação contínua com cliente/equipe tratados separadamente;
- ✅ avaliação privada alinhada ao suporte: após confirmação da entrega, o responsável humano é removido antes de qualquer nota;
- ✅ se a remoção do responsável falhar, a avaliação não avança;
- ⏳ validação real final da avaliação privada comercial no próximo deploy controlado;
- revisar UX de mensagens;
- continuar endurecendo operações dependentes do WhatsApp Web;
- preservar renderer/swap como trilha operacional separada.

## P0 — Conciliação de Pix e cancelamento seguro (24/11/2026)

**Prioridade:** 🔴 P0 / alta — próxima atualização comercial, **não executar nesta janela de estabilização**.

**Status:** ⏳ Planejado — diagnóstico inicial concluído; sem alteração de código, credenciais ou banco de produção nesta etapa.

**Contexto confirmado em 24/11/2026:**

- A correção simplificada dos upgrades de muros considera, **somente no orçamento**, os muros abaixo do nível 12 como nível 12, sem modificar o JSON original; a contratação `1 — Contratar` foi validada pelo E2E isolado e por pedido real no WhatsApp.
- O pedido de teste `WALL-20261124-61C429` foi cancelado antes do Pix; tanto `payment_status` quanto `order_status` ficaram `cancelled`, sem `payment_external_id`.
- O pedido `WALL-20261124-8266ED` (R$ 39,13; Payment ID `190287108871`) **não é Pix pendente**: o banco passou a registrar `payment_status=approved`, `payment_status_detail=accredited`, `order_status=waiting_execution`. **Não cancelar, estornar nem tratar como teste sem confirmar titularidade e origem.**
- O cancelamento atual pelo WhatsApp bloqueia o cancelamento local se já existir `paymentExternalId` **ou** `paymentIdempotencyKey`, orientando a aguardar o Pix expirar; não foi localizada uma operação de cancelamento externo no serviço comercial.
- `syncMercadoPagoPaymentByExternalId` consulta o Mercado Pago e sincroniza status; há webhook autenticado e consulta manual, mas **não foi identificada** rotina periódica de conciliação de Pix pendentes.
- `mapMercadoPagoStatus` converte estados desconhecidos em `pending`; o tratamento explícito de expiração ou de estados inesperados precisa ser revisado.
- O e-mail do pagador não é persistido em `commercial_orders`; a tentativa de consulta autenticada falhou porque `MERCADO_PAGO_ACCESS_TOKEN` não estava disponível no ambiente consultado pelo script de diagnóstico. **Não copiar tokens para logs ou arquivos nem presumir que o pagamento pertence a determinada pessoa.**

**Escopo da próxima implementação:**

1. Definir máquina de estados explícita para `pending`, `approved`, `rejected`, `cancelled`, `refunded` e expiração, distinguindo status desconhecidos para impedir encerramento indevido.
2. Implementar conciliação periódica, limitada e idempotente de cobranças pendentes com confirmação via Payments API, incluindo backoff, logs sem dados sensíveis e deduplicação de webhooks.
3. Definir procedimento de cancelamento de pedidos com Pix gerado: verificar estado real no Mercado Pago, verificar se existe operação de cancelamento aplicável e **nunca cancelar só o SQLite** quando houver cobrança externa.
4. Garantir que aprovação tardia não seja perdida e que pagamento aprovado nunca seja cancelado automaticamente; tratar reembolso como processo separado, com autorização e trilha de auditoria.
5. Definir política de expiração e UX de cliente (consulta, orientação, nova contratação e suporte humano), considerando limitações da API e do meio de pagamento.
6. Criar testes isolados com mocks para `pending → approved`, expiração, cancelamento externo, webhook atrasado/duplicado, timeout, reinício e corrida entre conciliação e webhook.
7. Validar em homologação antes do deploy, preservando pagamentos legítimos e sem gerar Pix real em testes automatizados.

**Critérios de aceite:** nenhum Pix pago é cancelado por engano; nenhum Pix externo permanece com estado local divergente após conciliação bem-sucedida; não há duplicidade de cobrança nem perda de confirmação; pedidos cancelados antes de criar cobrança continuam cancelando corretamente; testes E2E aprovados e logs auditáveis sem credenciais/PII.

---

## Bot de Doações — Opção 3

**Status:** 🟢 Produção assistida — fluxo principal implementado e validado de ponta a ponta em 28/10/2026

Objetivo alcançado:

Transformar a opção `3 — Bot de doações` em um serviço comercial completo dentro do mesmo lifecycle transacional já utilizado pelo upgrade de muros, sem criar um segundo sistema de cobrança ou pós-pagamento.

### Planos

- Plano Automação — **R$ 60,00 / 30 dias corridos**;
- Plano Completo — **R$ 90,00 / 30 dias corridos**.

### Core comercial implementado

- submenu próprio;
- validação de clã pela Clash API;
- responsável pela contratação;
- resumo e confirmação;
- e-mail do pagador;
- PIX Mercado Pago;
- idempotência e webhook existentes reutilizados;
- `waiting_execution`;
- grupo de implantação;
- `/iniciar`;
- `/entregue`;
- contrato/vigência;
- suporte posterior pela opção 4.

### Plano Completo — estoque

Estados persistentes:

```text
available
reserved
active
maintenance
disabled
```

Comandos administrativos:

```text
/addcontadoacao #TAG
/remcontadoacao #TAG
/contasdoacao
```

A capacidade é dinâmica e não fica hardcoded.

### Fila FIFO e transparência

Grupo oficial:

`KODA • Fila Bot de Doações`

Implementado:

- entrada por link;
- `joined_at` persistente;
- ordem FIFO;
- saída = perda imediata da posição;
- reentrada = final da fila;
- confirmação privada da posição;
- painel público da fila no grupo;
- atualização em entrada, saída, promoção e expiração;
- nome público quando resolvível, com fallback seguro;
- nenhuma identidade/TAG de conta interna KODA exibida.

### Promoção automática

O caminho normal não depende mais de `/disponivel`.

```text
vaga available
↓
primeiro cliente waiting
↓
CLI-XXXXXX
↓
conta reserved
↓
cliente promoted
↓
24h
↓
aviso privado
↓
fila pública atualizada
```

`/disponivel CLI-XXXXXX` permanece como ferramenta administrativa/fallback.

### Checkout rápido

Cliente promovido recebe:

```text
1️⃣ Continuar contratação
0️⃣ Desistir da vaga
```

`1` pula a navegação `menu → Bot de Doações → Plano Completo` e segue diretamente para os dados do serviço usando a conta já reservada.

`0` cancela a oportunidade, devolve a conta ao estoque e permite nova reconciliação da fila.

### Renovação e vencimento

Implementado:

- `/renovar` / `/renew`;
- restrição administrativa em grupos;
- múltiplos contratos por WhatsApp com seletor;
- uma renovação pendente por contrato;
- +30 dias após a vigência atual;
- mesma conta preservada no Plano Completo;
- lembretes nos últimos 5 dias;
- grupos vinculados + grupos acompanhados;
- privado como fallback;
- vencimento sem renovação libera a conta ao estoque.

### Configuração e internacionalização

- `group_clans` + `group_tracked_clans` suportados;
- migração de `donation_bot_group_settings`;
- proteção do último grupo de renovação ativo por clã;
- PT-BR usa `/config`;
- English usa `/settings`;
- English usa `/renew`.

### Validação em produção controlada

Validado em 28/10/2026:

- fila e posição;
- reentrada;
- promoção automática;
- oportunidade `CLI-8247E0`;
- reserva de 24h;
- checkout rápido;
- pedido `DON-20261028-A6AB62`;
- PIX de R$ 90,00;
- pagamento aprovado;
- contrato #5 `pending_activation`;
- `/entregue`;
- contrato #5 `active`;
- estoque final `active: 3`;
- fila final `0`.

### Produção assistida

A funcionalidade permanece disponível para clientes reais enquanto casos de borda são observados.

Acompanhar:

- múltiplos clientes simultâneos na FIFO;
- expiração natural de 24h com próximo cliente;
- restart durante reserva;
- pagamentos rejeitados/cancelados;
- regressões de grupo/WhatsApp;
- comportamento de longo prazo de renovação e vencimento.

Pendências operacionais antes do fechamento definitivo:

- remover logs temporários de diagnóstico da fila;
- desligar `KODA_COMMERCIAL_TEST_MODE` após a janela de testes;
- smoke test final sem comandos de teste;
- `/maintenance off` quando a janela controlada for encerrada.


# Prioridade imediata — Suporte Humano e Hardening de Fluxos

## Suporte humano — Opção 4

**Status:** ✅ Implementado e validado de ponta a ponta em produção em 16/10/2026

Fluxo:

```text
opção 4
↓
confirmação do cliente
↓
KODA • Suporte XX
↓
cliente + KODA + responsável humano
↓
atendimento
↓
/encerrar
↓
responsável humano removido
↓
avaliação privada cliente + KODA
↓
resolução + nota + comentário
↓
feedback persistido
↓
grupo encerrado
```

Implementado:

- tickets persistentes em `support_tickets`;
- numeração histórica `KODA • Suporte 01`, `02`, `03`...;
- prevenção de atendimento ativo duplicado por cliente;
- criação de grupo com lazy-load do bundle do WhatsApp;
- imagem padrão imediatamente após a criação;
- suporte a privacidade com **link explícito gerado pela KODA**, após detecção do bloqueio de inclusão;
- reconciliação por `group_join` + worker periódico;
- equivalência defensiva entre `@lid` e telefone;
- promoção do responsável humano a administrador;
- `/encerrar` reservado ao responsável;
- remoção do atendente antes de qualquer pergunta de avaliação;
- confirmação de resolução;
- nota de 1 a 5;
- comentário opcional;
- persistência em `support_ticket_feedback`;
- fechamento idempotente com retry pelo worker;
- grupo renomeado para `KODA • Suporte XX • Encerrado`;
- grupo restrito a administradores;
- cliente removido ao final.

Validação real concluída no WhatsApp.

## `group_join` e boas-vindas

**Status:** ✅ Corrigido e validado em produção

A chamada `notification.getChat()` foi removida do caminho crítico porque acabava em `Client.getChatById()` e falhava no WhatsApp Web com erro Puppeteer `r: r`.

O fluxo passou a resolver o nome do grupo pelo Store interno e preserva:

- exclusão de grupos comerciais do welcome genérico;
- exclusão de grupos `KODA • Suporte XX`;
- boas-vindas normais para grupos aprovados;
- opção `welcome_new_members_enabled` do `/config`.

Boas-vindas validadas novamente em produção após inclusão real de membro.

## Deduplicação de mensagens privadas

**Status:** ✅ Persistência implementada e smoke test final validado em produção em 22/10/2026

A proteção evoluiu além do cache em memória. A KODA agora utiliza SQLite para impedir replays mesmo quando o WhatsApp reapresenta a mesma ação com IDs diferentes.

Implementado:

- tabela `processed_messages`;
- chave por `message_id` e `fingerprint`;
- fingerprint semântico com remetente, autor, tipo, corpo e timestamp;
- limpeza periódica por TTL;
- processamento fail-closed em erro de persistência;
- correção do fingerprint de grupos para evitar colisões genéricas.

Objetivo:

- impedir que uma única resposta privada avance por vários estados do menu;
- evitar abertura de fluxo comercial/suporte por replay;
- preservar a deduplicação após restart do processo.

Validação final em produção — 22/10/2026:

- registro de idioma do usuário de teste removido de `user_settings` para simular primeiro contato real;
- uma única mensagem privada iniciou o bootstrap de idioma;
- seletor de idioma apareceu uma única vez;
- resposta `2` foi consumida pelo estado correto;
- confirmação de Português (Brasil) apareceu uma única vez;
- menu principal apareceu uma única vez;
- nenhuma duplicação foi observada.

Conclusão:

- o smoke test obrigatório foi concluído com sucesso;
- a correção de deduplicação privada permanece homologada;
- manter apenas monitoramento de regressão em uso real.


# Prioridade imediata — Community Layouts / Content Creators

## V1 — primeira versão estável

**Status:** ✅ Implementada e validada em produção

**Fechamento funcional:** 30/10/2026

Objetivo:

Criar um canal controlado para criadores de conteúdo enviarem layouts de Clash of Clans à KODA, persistir esse acervo e distribuí-lo automaticamente aos grupos aprovados, respeitando preferências de cada grupo.

### Submissão de layouts

Implementado:

- grupo dedicado de criadores configurado por `KODA_CREATOR_LAYOUTS_GROUP_ID`;
- cadastro persistente de criadores em `content_creators`;
- criadores não precisam possuir conta Clash vinculada ao perfil;
- submissão por imagem com legenda na mesma mensagem;
- campos suportados: TH/CV, Categoria/Category, Link/Layout, Crédito/Credit e Observação/Comment/Notes;
- categorias suportadas na V1: War, CWL, Ranked, Farm e Hybrid;
- validação do link oficial `link.clashofclans.com` com ação `OpenLayout`;
- imagem persistida em `data/community-layouts/`;
- registro persistente em `defense_layouts`;
- geração de código público único no formato `LYT-XXXXXX`;
- suporte a crédito específico por layout com fallback para o link padrão do criador;
- observações opcionais preservadas na publicação.

### Distribuição automática

Implementado:

- publicação automática com imagem e legenda completa;
- exclusão do grupo de criadores da distribuição;
- respeito ao toggle geral `community_layouts_enabled`;
- distribuição apenas para grupos aprovados e elegíveis;
- localização PT-BR / English conforme idioma do grupo;
- identificação visual do TH, categoria, criador, conteúdo do criador, observação, link de cópia, ID do layout e data de publicação.

### Filtro por criador no `/config` / `/settings`

Implementado:

- modo `all`: recebe automaticamente layouts de todos os criadores ativos, inclusive novos criadores futuros;
- modo `selected`: recebe automaticamente apenas os criadores selecionados;
- persistência em `group_layout_creator_settings` e `group_layout_creator_preferences`;
- ausência de configuração específica preserva compatibilidade retroativa com modo `all`;
- criadores inativos não são apresentados no seletor;
- filtro afeta somente a distribuição automática;
- consulta manual por `/layout` permanece independente do filtro automático.

Validação real concluída:

- dois criadores ativos disponíveis no painel;
- seleção individual de criador salva corretamente pelo `/config`;
- confirmação textual do criador selecionado exibida no grupo;
- distribuição automática respeitando a preferência configurada validada em produção.

### Consulta manual `/layout`

Implementado na V1:

- fluxo interativo por Town Hall e categoria;
- consulta direta por argumentos, por exemplo `/layout TH18 Ranked`;
- retorno de um layout ativo compatível;
- seleção atual aleatória entre layouts ativos compatíveis via `ORDER BY RANDOM()`;
- layouts antigos continuam elegíveis sem expiração automática enquanto permanecerem ativos e o criador estiver ativo;
- código `LYT-XXXXXX` preservado como identificador único do layout.

### Compatibilidade de mídia com WhatsApp Web

Durante a homologação real foi identificado um problema upstream no `whatsapp-web.js` 1.34.7:

- mensagens de imagem podiam chegar sem `message.id._serialized`;
- o identificador completo permanecia disponível em `$1`;
- o downloader interno recebia `application/octet-stream` para mídia do tipo `image`;
- `downloadAndMaybeDecrypt()` precisava receber explicitamente `mimetype`.

Hardening implementado:

- resolução defensiva de `sourceMessageId` com prioridade para `_serialized`, `$1`, `id.id` e fingerprint;
- fallback específico de download para submissões de layouts;
- lookup do `Msg` interno do WhatsApp Web;
- passagem explícita de `mimetype` ao downloader;
- detecção defensiva de MIME por assinatura Base64;
- manutenção do fluxo sem alteração direta de `node_modules`.

Validação real:

- submissões dos criadores `KODA TEST` e `Angels-Brazil` processadas com imagem;
- imagens persistidas;
- layouts criados com IDs próprios;
- distribuição automática concluída em grupos reais;
- `/layout` recuperando layout persistido com imagem.

### Limitações conhecidas da V1

- a reação visual `✅` no grupo de criadores ainda não aparece em mensagens sem `_serialized`; o layout é salvo e distribuído normalmente, portanto o problema é apenas de confirmação visual;
- duplicidade real por conteúdo ainda não é bloqueada: a proteção atual garante idempotência da mesma mensagem pelo `source_message_id`, mas um novo envio do mesmo `OpenLayout` pode gerar outro registro;
- `/layout` ainda entrega um único resultado por consulta e não possui catálogo paginado;
- o código `LYT-XXXXXX` já identifica unicamente o registro, mas a consulta direta `/layout LYT-XXXXXX` ainda não foi exposta ao usuário.

### Refinamentos ainda válidos — consultas e deduplicação

Prioridades aprovadas:

1. corrigir a reação `✅` usando o identificador compatível com mensagens sem `_serialized`;
2. deduplicar layouts pelo identificador real de `OpenLayout`, independentemente de `/pt`, `/en` ou outro locale da URL;
3. impedir redistribuição de um layout já cadastrado e informar o `LYT-XXXXXX` existente ao criador;
4. criar catálogo paginado por TH/categoria sem carregar todo o banco em memória;
5. permitir navegação entre resultados anteriores e próximos;
6. permitir consulta direta por `/layout LYT-XXXXXX`;
7. preservar todo o histórico ativo, inclusive layouts antigos, sem limite temporal arbitrário;
8. definir estratégia futura de expiração/inativação apenas se houver necessidade operacional real.


---

# Prioridade imediata — Expansão do Acervo de Layouts

**Status:** 🟡 Próxima sprint preparada — 05/11/2026

Objetivo:

Aumentar o acervo do Community Layouts usando a base já homologada do Content Collector.

## Base disponível

- Collector Core multifuente;
- Content Review desktop/mobile;
- quatro fontes Facebook;
- bridge Windows → VPS;
- coleta a cada 10 minutos;
- Task Scheduler;
- deduplicação por publicação e `OpenLayout`;
- imagem principal segura;
- aprovação para Community Layouts.

## Inteligência de metadados

```text
LL
→ Categoria continua Ranqueada
→ Observações: Liga sugerida: Legend League (LL)
```

```text
31-33
→ Categoria continua Ranqueada
→ Observações: Liga sugerida: 31-33
```

```text
cc: 2ig 2w
→ Observações: Castelo do Clã sugerido: 2 Ice Golem + 2 Witch
```

A liga e o CC são metadados; não criam novas categorias.

## Expansão

Prioridades:

1. parser de `Observações`;
2. testes com siglas reais;
3. novas fontes Facebook;
4. onboarding/homologação de fontes;
5. prospecção assistida de criadores;
6. WhatsApp Source Adapter em grupos autorizados;
7. métricas por fonte;
8. evolução da fila de distribuição.

## Arquitetura futura

```text
Facebook ───────────────┐
WhatsApp autorizado ────┼─→ Collector Core
Outras fontes futuras ──┘
                         ↓
                    Deduplicação
                         ↓
                    Content Review
                         ↓
                 Community Layouts
```

O Collector nunca distribui diretamente.

## Preferências futuras por grupo

- THs;
- categorias;
- criadores selecionados/bloqueados;
- quantidade diária;
- horários;
- histórico;
- prevenção de repetição por grupo/layout.

## Métricas

- candidatos por fonte;
- únicos;
- duplicados;
- aprovados;
- rejeitados;
- editados;
- acerto de TH/categoria/Observações;
- erros de fonte;
- layouts aprovados por semana.

## Evolução da distribuição — worker por ciclos

**Status:** 🟡 Implementado / produção assistida — 06/11/2026

Configurável pelo `/config`:

- recebimento automático;
- criadores;
- THs/CVs;
- 5, 10 ou todos por ciclo;
- periodicidade relativa de 12h ou 24h.

Implementado:

- worker iniciado junto ao `ready`;
- filtros de criador e TH/CV;
- histórico persistente por grupo/layout;
- prevenção de repetição;
- baseline do catálogo existente;
- espaçamento entre mensagens e grupos;
- remoção do disparo imediato após aprovação.

Validado:
- TH17/TH18 bloqueando TH14;
- grupo em modo todos recebendo TH14;
- persistência dos filtros;
- feedback do `/config`.

Pendente:
- ciclos naturais de 12h/24h;
- lotes naturais de 5/10;
- monitoramento de responsividade.


---

# Prioridade P0 — TH19: descoberta, catálogo e distribuição (16/11/2026)

**Status histórico (16/11/2026):** banco migrado, funcionalidades de ponta a ponta ainda pendentes naquela data. Em 12/12, aceite integral ainda não demonstrado nesta revisão. Ver histórico em `SPRINT-BRIEF-FACEBOOK-20261123.md` e `RELEASES.md`.

- **Concluído:** parser e consulta reconhecem TH19; Content Review aceita edição para nível 19; três tabelas SQLite migradas com backup; `/health` HTTP 200; coletor Windows preservado a cada 45 minutos.
- **P0 pendente:** descobrir post real da Damocles Gaming com TH19 e OpenLayout; fazer chegar ao Review; aprovar e consultar por `/layout #TH19`; incluir CV19 na interface `/config`, salvar e verificar filtros por grupo.
- **P1 separado:** corrigir pareamento entre imagens e links OpenLayout em posts com múltiplos layouts e em posts com várias imagens do mesmo layout.
- **Não regressão:** cinco fontes ativas, ingestão autorizada Windows → VPS, deduplicação, ciclo de 45 minutos, controles de distribuição e acervo TH1–TH18.
- **Atenção:** o limite de 45 minutos substitui a descrição histórica de 10 minutos, que se refere à configuração anterior.

---

# Atualização de prioridades — 12/12/2026

- **Agora:** Jogos do Clã, diretamente na `main`, após análise dos precedentes e aprovação do escopo.
- **Facebook Collector:** preservar o código consolidado e a operação autorizada existente; homologação 2×1, 5×5 completa, Clan Capital e cadência real continuam condicionadas às evidências do brief arquivado. Não reabrir uma sprint indefinida de scraping.
- **Comercial (direção acordada, não implementada):** após Jogos do Clã e atualização do site, revisar a retirada da oferta de upgrade de muros e bot de doações da KODA, preservando infraestrutura comercial genérica aproveitável. Serviço de doações separado da KODA; monetização de recursos próprios, como notificações premium, exige sprint e avaliação de conformidade próprias. Não remover fluxos nesta sprint.
- **Infraestrutura:** manutenção corretiva encerrada, disco Linux de 59% para 40%, 29 GiB disponíveis na última medição. Backlog não bloqueante: monitoramento do disco e CacheStorage, eficácia dos limites de cache, tratamento de `notFound` na Raid. Sem upgrade de VPS justificado pelas medições atuais.


---

# Atualização de prioridades — 13/12/2026

Esta ordem substitui as prioridades operacionais anteriores, sem apagar o histórico das fases e releases.

1. **Sprint 1 — Desvinculação comercial:** preservar e extrair doações e upgrade de muros, com código, dados necessários, dependências e runbook próprios; retirar novas contratações da KODA e assegurar continuidade de obrigações existentes. Novo número e implantação do segundo bot não bloqueiam a sprint.
2. **Sprint 2 — Inteligência administrativa:** `/grupos` distingue aprovação, presença, operação e utilização; preservar histórico, evidenciar estado desconhecido, preparar visibilidade Free/Premium e métricas de jogadores e clãs.
3. **Sprint 3 — Infraestrutura de monetização:** definir planos, preços, permissões, assinaturas, vencimentos e pagamentos; opção 2 do menu privado dedicada a planos quando implementada. Não anunciar recursos indisponíveis.
4. **Sprint 4 — Jogador Premium:** lembretes privados de inscrição e ataques da Ranqueada, Agenda Inteligente de múltiplas contas; histórico de evolução e relatórios HD em etapa subsequente. Preservar vinculação de contas e consultas existentes gratuitas como direção acordada.
5. **Sprint 5 — Clã Premium:** remoção ou personalização de marca d'água, personalização de informações e notificações; inteligência de desempenho e escalações em evolução posterior. Matriz final e preços ainda não definidos.
6. **Sprint 6 — Lançamento comercial:** homologação, divulgação e acompanhamento de assinaturas e indicadores.

O bot comercial independente terá outro número, sessão, banco, configuração, processo e repositório. Sua ativação é um projeto posterior, não uma dependência para a evolução da KODA. Preservar os componentes genéricos de pagamento que forem úteis, sem acoplar a futura assinatura KODA aos pedidos de muros/doações. A homologação natural dos Jogos do Clã permanece pendente, sem reabrir seu escopo nesta sprint.

---

# Atualização comercial e prioridades — 13/12/2026

Este adendo substitui a ordem de prioridades de 13/12 anterior e suas definições comerciais provisórias, sem alterar o histórico de funcionalidades entregues. Sprint 1 concluída no escopo simplificado, v0.21.0 `fa87d13`; código e dados legados preservados, segundo bot adiado.

## Modelo de produto acordado

| Produto | Mensalidade BRL | Benefício / limite |
|---|---:|---|
| Jogador Free | 0 | Autovinculação verificada e consultas manuais existentes |
| Jogador Premium | 7,90 | Benefícios privados da identidade verificada, múltiplas contas, limite a definir |
| Clã Free | 0 | Um grupo autorizado por TAG |
| Clã Premium | 12,90 | Dois grupos autorizados por TAG |
| Grupo adicional | 4,90 (proposta) | A partir do terceiro grupo autorizado do mesmo clã Premium |

Assinatura de clã pertence à TAG normalizada; benefício de grupo exige autorização do par TAG + ID WhatsApp e vigência. Grupos podem ser mistos: nenhum benefício se propaga para outro clã ou jogador. Assinatura individual independente. Limites por clã, não por comunidade. Não confundir vínculo de perfil, vínculo administrativo e tracking. Autovinculação permanece gratuita. Novos limites e retirada de benefícios hoje gratuitos só após lançamento, comunicação e política de transição aprovada; preservar vínculos existentes.

### Matriz de funcionalidades

- Free: consultas existentes (Arsenal, Ranqueada, clã, Guerra, CWL, Raid, Clan Games), notificações gerais sem menção individual, autovinculação e verificação.
- Jogador Premium: lembretes privados de inscrição/ataques Ranqueada e agenda inteligente de múltiplas contas. Evolução pessoal e relatórios HD em etapas posteriores.
- Clã Premium: menções reais individuais em eventos, associação administrativa individual e em lote no /config (recursos existentes a restringir somente no lançamento), remoção/personalização da marca d’água, personalização de cards e notificações. Relatórios avançados e escalação CWL posteriormente. Vínculos administrativos não comprovam propriedade; remoção e correção de dados devem continuar acessíveis mesmo após downgrade. Definir tratamento do /membros, de menções manuais e de consultas fora do grupo antes de aplicar restrições.

### KODA Creators

Código opcional na contratação de Jogador ou Clã Premium, sem acréscimo ao cliente. Comissão recorrente padrão de 15% sobre pagamentos efetivamente confirmados; percentual individual negociável, configurável e com histórico de vigência. Alterações prospectivas, sem recalcular pagamentos antigos; registrar taxa aplicada por transação. Propostas a validar: base bruta ou líquida de tarifas/impostos, arredondamento em centavos, atribuição em renovações e adicionais, regras de troca de código e autoindicação, repasse mensal e mínimo de R$ 50,00. Estornos/reembolsos ajustam o saldo, sem duplicidade. Painel de criador sem dados pessoais de assinantes; relatório de conversões, receita, comissão e repasses. Não prometer categorias ou aumentos automáticos.

## Ordem de desenvolvimento

1. Sprint 1 — concluída: desvinculação comercial e preservação do Mercado Pago.
2. Sprint 2 — /grupos: inventário, presença, operação, utilização, clãs únicos, vínculos e classificação comercial preparada, sem bloqueios ou cobranças.
3. Sprint 3 — infraestrutura: catálogo, identidade pagadora, assinaturas, vigência, direitos por par clã/grupo, limites, pagamentos Mercado Pago, idempotência, atribuição de código de criador. Não pressupor que PIX atual seja cobrança recorrente automática.
4. Sprint 4 — Jogador Premium.
5. Sprint 5 — Clã Premium e gates de menções, vínculos administrativos e personalização; transição dos vínculos atuais somente quando aprovada.
6. Sprint 6 — KODA Creators: cadastro, comissões, auditoria, repasses e relatórios; comandos /criadores e /financeiro são propostas.
7. Sprint 7 — lançamento: homologação integral, tarifas, custos e regras comerciais definitivas, comunicação, transição e ativação de cobranças.
8. Sprint 8 — expansão internacional: PayPal/USD, moeda, câmbio e conciliação a definir.

O site continua projeto separado. Nenhuma mudança de versão pública, schema ou runtime é autorizada apenas por este planejamento.

---

# Atualização de prioridades — 15/12/2026 (BRT)

Este adendo prevalece sobre a numeração de 13/12; preserva a ordem comercial acordada posteriormente na Sprint 2. A partir de hoje, numerar as sprints pela ordem de execução, sem alterar as decisões de produto anteriores.

| Sprint atual | Correspondência anterior | Objetivo / estado |
|---|---|---|
| 1 | 1 | Desvinculação comercial — concluída |
| 2 | 2 | Inteligência administrativa, canal oficial e comunicados — encerrada com ressalva |
| 3 | 5 | Clan Premium: catálogo de benefícios, sinalização e infraestrutura de gates, sem ativação |
| 4 | 4 | Player Premium |
| 5 | 6 | KODA Creators |
| 6 | 3 | Assinaturas, pagamentos, direitos persistentes, vigência e comissões por pagamento |
| 7 | 7 | Homologação, política de transição, lançamento e ativação explícita |
| 8 | 8 | Internacionalização / PayPal USD |

## Sprint 3 — Clan Premium: preparação

- Definir e documentar matriz Free/Premium e mapear cada superfície real: /config, comandos, handlers, workers e renderizadores. Identificar recursos elegíveis com selo Premium; cadeado e restrição efetiva ficam prontos para o lançamento, sem interromper benefícios existentes.
- Benefícios já acordados: menções individuais em eventos, associações administrativas (individual/lote), remoção/personalização da marca-d'água, personalização de cards e notificações. Recrutamento, relatórios avançados e escalação CWL permanecem evolução futura, sem prometer disponibilidade.
- Benefício de Clã Premium pertence à TAG normalizada e ao grupo autorizado, não ao admin nem à comunidade. Clã Free: um grupo; Clan Premium: dois grupos por TAG (R$ 12,90/mês); adicional R$ 4,90 proposto. Player Premium R$ 7,90/mês permanece independente. Limites somente simulados até ativação aprovada.
- Manter todas as consultas manuais atuais, autovinculação, notificações gerais e remoção/correção de dados acessíveis. Não restringir /membros ou menções manuais sem decisão específica; preservar autorização original.
- Não implementar checkout, cobrar, ativar flags de enforcement, remover vínculos ou anunciar disponibilidade comercial. Canal de layouts continua gratuito e independente: configuração atual 5 por 24 h. Collector 2.0 incremental.
- /grupos permanece inconsistente (INC-027). Não utilizar sua contagem como verdade de presença, base de cobrança, concessão de direitos ou número de clientes. Retomar após entregas prioritárias. Comunicados são evidência complementar de entrega por destinatário, não inventário de presença.
- Próxima ação: inspeção do código e matriz de adoção por recurso; aprovação antes de implementação conforme SPRINT-BRIEF ativo. Nenhum deploy do Dashboard nesta etapa; se necessário, abrir escopo separado.

## Decisão adicional da Sprint 3 — Menções em eventos

Todas as menções reais de todos os eventos serão Clan Premium após lançamento. Criar chave geral persistente “Menções em eventos” no /config de grupo, com selo Premium e cadeado aberto durante preparação; após ativação, cadeado fechado para Free e aberto para Premium autorizado. Chave geral não substitui configurações específicas dos eventos, que permanecem preservadas. Desligar a chave ou negar direito elimina somente o ping, não o aviso ou os nomes em texto. Migração preserva comportamento atual; nenhuma cobrança, novo ping ou bloqueio comercial nesta sprint. Detalhes e aceite no brief ativo.

---

# Atualização de prioridades — 16/12/2026 (BRT)

Este adendo mantém a ordem revisada em 15/12 e registra a entrega da Sprint 3 e o escopo da próxima sprint. Não altera o histórico anterior nem autoriza contratação, enforcement ou deploy por si só.

## Situação das entregas

| Sprint | Prioridade | Estado em 16/12 |
|---|---|---|
| 1 | Desvinculação comercial | Concluída no escopo revisado |
| 2 | Inteligência administrativa, canal oficial, comunicados | Encerrada com ressalvas registradas |
| 3 | Clan Premium — preparação | v0.23.0 / RC6-r4 implantado (b5a41d5); implementação entregue; homologação natural em acompanhamento |
| 4 | Player Premium | Brief preparado: 4A Agenda Inteligente, depois 4B Ranqueadas |
| 5 | KODA Creators | Planejada |
| 6 | Assinaturas, pagamentos, direitos persistentes e comissões | Planejada |
| 7 | Homologação, transição e lançamento | Planejada; exige aprovação explícita |
| 8 | Internacionalização / PayPal USD | Planejada |

### Sprint 3 — entrega e pendências não bloqueantes ao planejamento

- Catálogo e gates de Clan Premium em preparação, sinalização Premium e preferências de eventos, associação administrativa e personalizada dos cards.
- 20 opções de paleta (incluindo Original), RGB/HEX, profundidade e motor adaptativo nas nove famílias de cards; assinatura de clã personalizada/oculta, badges do arsenal no canto inferior esquerdo e resumo de alterações do /config.
- Guerra e CWL: lembretes Premium de defesa 6/3/1 h, chaves independentes, /doado (/donated) com confirmação e suspensão específica da batalha em todos os destinos elegíveis. RC6-r1 determina execução apenas em grupo autorizado, mesmo sem acompanhamento do clã no grupo de origem.
- RC6 em `e7b28cb`, TypeScript e 1.180 assertions das cinco suítes no Windows; suíte RC6 repetida na VPS. RC6-r1 `f825f4e` restringiu /doado a grupos e publicou v0.23.0; RC6-r2 `6e32287` corrigiu validação de TAG e antecipação do /doado; RC6-r3 `e550522` integrou @all nativo; RC6-r4 `b5a41d5` corrigiu repetição de envio ambíguo (209 assertions de defesa, TypeScript OK no Windows/VPS). /vincular, /rankdefesas, menção coletiva nativa e confirmação entre grupos observados/aceitos. Detalhes em RELEASES.md e brief arquivado.
- Monitorar os marcos naturais de guerra no rec (3/1 h após correção; última imagem das 16h43 sem novo aviso após 16h29), confirmação /doado quando doações reais concluídas, independência dos ataques e CWL em temporada real; manter revisão visual das paletas. Bloqueio privado de /doado coberto nos testes RC6-r1; confirmação entre grupos validada em produção. Corrigir regressões críticas antes de expandir notificações privadas. Não apagar ledgers ou forçar eventos.
- Nenhum plano ativo, pagamento ou enforcement foi habilitado pela Sprint 3.

## Sprint 4 — Player Premium (próxima sprint)

**Objetivo:** tornar a rotina do jogador mais organizada, acompanhando uma ou várias contas Clash vinculadas ao mesmo perfil WhatsApp. A entrega é separada em duas etapas: primeiro a agenda pessoal, depois as ranqueadas. Preparação e homologação assistida antes do lançamento.

**Produto acordado (revisão de 16/12/2026):** Player Premium — R$ 7,90/mês para 5 contas verificadas monitoradas, R$ 1,90/mês por conta adicional. Direito pertence à identidade WhatsApp do assinante, independente do Clan Premium (R$ 12,90/mês planejado) e do grupo onde solicita o painel. Vinculação de contas permanece gratuita, sem novo limite comercial. A ordem persistente das contas verificadas determina quais estão contempladas, com cadeado discreto nas excedentes; reordenar/retirar/reinserir no monitoramento sem apagar o vínculo. A mesma capacidade vale para agenda e ranqueadas; excedentes não geram consultas Premium. Nenhuma cobrança ou assinatura real na Sprint 4. Sprint 6 fica responsável por faturamento, vigência, adicionais, pró-rata e renovação.

**Isenção institucional aprovada:** jogadores da K.O.D., K.O.D.rec e Insurreição terão Player Premium integral, gratuito e sem limite comercial de contas. Proposta operacional sujeita a confirmação das TAGs oficiais e regra de filiação: pelo menos uma conta própria verificada com filiação atual comprovada a um dos três clãs concede direito à identidade do jogador e abrange suas demais contas verificadas. Não usar nome do clã, simples cadastro de clã, associação administrativa ou presença no WhatsApp como prova. Isenção distinta de plano pago; sem bypass de opt-in, verificação, limites técnicos, cache ou dedup. Falha de API não comprova ingresso/saída; revalidar com fonte confiável, não cobrar automaticamente; na saída confirmada, preservar vínculos/config e aplicar apenas direito pago vigente, ou Free após enforcement. TTL/tolerância a aprovar.

**Painel individual aprovado:** /jogador em PT-BR e /player em EN em grupo KODA aprovado, sem requisito de administrador; link privado temporário de 10 min no padrão /config | /settings. Painel web PT/EN separado de configurações do grupo, sessão por usuário, selo PREMIUM e cadeados; capacidade, ordem, seleção, agenda e preferências futuras de ranqueada. Não abrir comandos de usuário no privado, não alterar menu numérico existente.

**Free:** preservar consultas existentes (inclusive /arsenal, /rank, /rankataques e /rankdefesas), perfil e autovinculação de múltiplas contas/clãs, avisos gerais já existentes em grupos e demais direitos estabelecidos. A exclusividade planejada é a agenda ativa e os lembretes pessoais automatizados, não retirar consultas manuais. Não cobrar nem ativar bloqueios comerciais durante a preparação.

### Etapa 4A — Agenda Inteligente do Jogador (prioridade 1)

Entregar uma agenda personalizada diretamente no privado da KODA, útil tanto para uma conta quanto para múltiplas contas, com visão resumida dos compromissos e pendências reais. Separar dados confirmados dos indisponíveis; não presumir participação ou pendência apenas porque um clã está vinculado.

| Evento | Informação a consolidar, quando disponível |
|---|---|
| Guerra normal | Conta/clã, participação, ataques usados/restantes e prazo de batalha |
| CWL | Conta/clã, rodada ativa, participação, ataque realizado/pendente e prazo real |
| Raid Weekend | Participação, ataques usados/restantes conforme dados confiáveis e prazo da Raid |
| Jogos do Clã | Pontuação conhecida, meta de evento configurada/confirmada se disponível e prazo |
| Ranqueadas | Espaço para integrar status e pendências somente após a etapa 4B |

**Fluxo aprovado e detalhes operacionais a validar antes de codificar**

1. /jogador ou /player no grupo aprovado abre sessão web pessoal, link somente no privado; painel no padrão /config e categoria JOGADOR/PLAYER com selo PREMIUM. Identidade, expiração, autorização de rota e formulário validadas no backend; aviso no grupo não revela dados pessoais.
2. Jogador visualiza contas e ordena/seleciona as verificadas vinculadas que sua capacidade contempla. Base 5, +1 por adicional, ilimitado para isentos. Cadeado nas excedentes, sem excluir vínculos; pode mudar ordem e ativar/desativar. Filtrar contas excedentes antes de consultas de Agenda e Ranqueadas; revalidar antes de envio, sem repetir notificações por mudança de ordem.
3. Consolidar uma mensagem privada legível, com visão geral por evento e agrupamento por conta quando necessário; destacar prazos e pendências, evitar spam de uma mensagem para cada conta. Ordenar por urgência e mostrar horário local/fuso explicitamente.
4. Propor resumo diário em horário escolhido pelo usuário (cadência, horário padrão, fuso e lembretes extras a aprovar). Separar consulta manual de agendamento. Não enviar mensagens automáticas antes de consentimento/ativação explícita; desativação interrompe futuras notificações. Nova automação default OFF, mesmo em preparação; piloto restrito aos perfis escolhidos pelo responsável.
5. Diferenciar sem pendências, não participante, evento encerrado, API indisponível e desconhecido. Não inventar meta, contagem de ataques, pontos ou prazo; marcar dados desatualizados e evitar avisos incorretos.

**Implementação técnica a planejar**

- Auditar serviços existentes de identidade (`src/users/`), Clash API, trackers de guerra/CWL, Raid, Clan Games, localidade e ciclo de envio; reaproveitar fontes, cache e scheduler onde couber. Confirmar campos disponíveis por evento antes de fechar o formato.
- Política Player Premium independente da de clã: direito por usuário canônico, preparação vs enforcement futuro, gate no backend e worker, reaproveitando contratos de entitlement em vez de assinatura fictícia. Política de capacidade de 5 + adicionais e isenção institucional separadas; sessão pessoal isolada da de grupo, preferência de ordem/seleção, backend autoritativo. Usar resolução PN/LID segura e revalidação dos vínculos.
- Preferências e agendamento persistentes no SQLite, alterações aditivas e compatíveis com dados existentes. Instantes em UTC, apresentação por fuso escolhido; considerar horário de verão e mudança de fuso. Fuso inicial America/Sao_Paulo é sugestão para PT-BR, não decisão final para todos.
- Deduplicação persistente por identidade, janela agendada e evento/conta quando necessário; distinguir consulta sob demanda e envio automático, limitar frequência, reavaliar opt-in, vínculo, elegibilidade e atualidade antes de expedir. Serializar envios com política de retry explícita; não tratar falha ou timeout ambíguo como autorização a reenviar em massa. Conforme a lição RC6-r4, reservar a chave de envio atomicamente no SQLite antes do transporte; resultado incerto ou reserva pendente após reinício consome o marco, sem retry automático.
- Não exigir que a conta ou o clã sejam acompanhados em grupo para receber agenda privada. Não divulgar dados do perfil a grupos ou outros usuários.
- Tratar indisponibilidade e limites da Clash API com cache/coordenação de consultas, backoff e telemetria; não degradar workers dos grupos nem duplicar avisos do clã.

**Critérios de aceite 4A:** TypeScript; testes de política e autorização, uma/múltiplas contas, dados parciais, idioma/fuso, opt-in e opt-out, revogação/desvinculação, agenda sem pendências, deduplicação, reinício, atraso e falha de API/WhatsApp com relógio controlado e SQLite temporário. Piloto de mensagem privada em perfis escolhidos pelo responsável, antes de habilitar para qualquer público. Aprovar o fluxo e a experiência visual/textual antes de avançar à etapa 4B.

### Etapa 4B — Ranqueadas (prioridade 2, após 4A)

**Objetivo:** auxiliar o jogador a não perder a inscrição de uma temporada ranqueada e a completar os ataques quando estiver participando. Dados e prazos precisam vir de fonte confiável; não prometer que o lembrete, por si só, impede rebaixamento.

1. Lembrete privado de inscrição quando a conta for elegível, houver janela de inscrição confirmada e ainda não estiver inscrita, visando evitar rebaixamento por inatividade. Interromper após inscrição confirmada ou encerramento da janela.
2. Durante temporada ativa, lembretes de ataques restantes e prazo de conclusão por conta, somente com participação e pendência confirmadas; cessar ao completar os ataques ou encerrar a temporada.
3. Integrar estado ranqueado à Agenda Inteligente sem duplicar notificações; distinguir resumo diário de lembrete acionável. Se a API não expuser evidência suficiente sobre inscrição, janela ou elegibilidade, apresentar indisponibilidade ou postergar o aviso específico; não inferir ausência de inscrição a partir de erro/ausência de dados.
4. Propor preferências separadas para inscrição e ataques, horários/limites a validar com o responsável e possibilidade de desativação. Não substituir os horários de Guerra/CWL por uma regra presumida para ranqueadas.
5. Reutilizar serviços e consultas atuais de ranked, clocks e identidade da 4A. Deduplicação por usuário, TAG da conta, temporada real, tipo de lembrete e janela; revalidação antes de enviar e sem replay indiscriminado de janelas passadas. A API pode variar por estado/temporada; validar contrato e amostra real antes de implementar notificações de inscrição.
6. Manter dados privados, PT-BR/EN, Free sem mensagens Premium após lançamento e sem alteração dos cards/consultas manuais. Acompanhar desempenho e impacto das consultas.

**Critérios de aceite 4B:** casos sem temporada, janela de inscrição aberta/fechada, inscrito/não inscrito quando confirmável, temporada ativa com ataques pendentes/completos, erro de API, mudança de temporada, múltiplas contas, opt-out, deduplicação e reinício. Teste simulado primeiro; homologação natural com conta real em temporada ativa/inscrição antes de declarar entrega completa. A agenda 4A deve estar validada antes de adicionar lembretes 4B.

### Sequência executiva e limites da sprint

- Primeiro (4.0): receber ZIP do HEAD real, revisar fonte, Guidelines/Incidents, contratos de dados e preferências; validar TAGs oficiais e comprovação de filiação, layout textual PT/EN, UX de painel individual, sessão/HTTP, matriz de fonte/cobertura e aceite 4A. Brief ativo detalha 4A.1–4A.4 e 4B.1–4B.3; confirmar propostas antes de código.
- Segundo: implementar 4A com testes e patch incremental; homologar no privado. Manter monitoramento da RC6 em paralelo.
- Terceiro: validar dados reais de ranqueada, implementar 4B após aceite da agenda, testar e homologar.
- Quarto: atualizar RELEASES.md e registrar decisões/pendências no brief. Não ativar anúncios automáticos nem cobranças apenas ao concluir os testes.
- Não incluir checkout, assinaturas recorrentes, direito persistente comercial definitivo, KODA Creators, PayPal, treinador/estatísticas avançadas, card de agenda HD ou mudança do site neste escopo sem aprovação específica. A agenda proposta é mensagem organizada no privado.
- Pendente de decisão: horário/cadência e fuso inicial, detalhes do painel e controles de seleção, novos vínculos, validade de comprovação de filiação, TAGs dos clãs, cobertura das fontes e horários de ranqueadas. O comando e o limite comercial estão definidos. Opt-in explícito com automação default OFF é requisito de segurança. Os demais pontos são propostas, não requisitos já implantados.

## Backlog preservado

- **Isenção de Clan Premium para os cinco grupos oficiais da organização:** aprovada como direção de produto para ajuste futuro, distinta da isenção pessoal dos jogadores. Identificar os cinco IDs de grupo e pares TAG/grupo autorizados; não ampliar direitos a outros grupos/clãs por nome, comunidade ou presença. Revisar gates Clan Premium após a prioridade de Player Premium; não alterar comportamento atual neste desenvolvimento.

- INC-027 (/grupos): contagem inconclusiva, não usar para cobrança ou autorização.
- INC-028/029: reconciliação de layouts/comunicados incertos sem reenvio por suposição.
- Homologação natural dos Jogos do Clã, Collector 2.0, evidências de canal e demais pendências históricas permanecem conforme registros anteriores. Site segue projeto separado.

---

# Atualização de prioridades — 17/12/2026 (BRT)

Decisão aprovada: concluir a homologação da Agenda Inteligente antes de iniciar a Sprint 5 — Segurança, Titularidade e Acompanhamento Compartilhado. Este adendo prevalece sobre as numerações e prioridades anteriores, inclusive as referências a sprints futuras no Sprint Brief, sem apagar o histórico. Não autoriza mudanças no runtime, banco, titularidades ou cobranças.

## Sprint 4 — prioridade imediata: concluir a agenda pessoal

- Baseline de homologação: RC6, commit `ab6e8e6`; produção anterior em `b5a41d5`. TypeScript e suíte RC6 aprovados no Windows; painel e reordenação de jogadores no /perfil validados no WhatsApp real. A prévia com API real da RC4 foi validada em ambiente isolado. Ainda não declarar a entrega automática integralmente homologada.
- Prosseguir somente com as contas próprias, verificadas, selecionadas e sem conflito de titularidade, no piloto autorizado. Lethis e Bella ficam temporariamente fora do acompanhamento: a consulta somente leitura encontrou duas identidades verificadas por TAG; isso não comprova que sejam pessoas distintas nem que exista uso indevido. Múltiplos vínculos podem ser legítimos. Esta exclusão decorre da política conservadora do RC6 e é temporária; não desvincular, transferir, mesclar ou rebaixar registros para contornar o conflito.
- Validar agenda no privado, horários locais e frequência escolhidos, eventos ativos e pendências comprovadas, atualização após cumprimento, ausência de mensagem quando tudo estiver concluído, opt-out, limites compartilhados, deduplicação e comportamento após reinício/falha. Não ampliar o piloto automaticamente.
- Preservar o escopo da etapa 4B (ranqueadas), reconhecimento e incentivo, sem ativar lembretes cujas regras ou fontes ainda não estejam validadas. Registrar pendências e revisar a sequência dessas entregas no fechamento da agenda. A próxima prioridade de desenvolvimento após o aceite da agenda é a segurança de titularidade; não iniciar seu código durante esta homologação.
- Manter o preço oculto na prévia, os vínculos e consultas gratuitas, a isenção institucional planejada e a automação restrita ao piloto. Nenhuma cobrança ou enforcement comercial.

## Sprint 5 — Segurança, Titularidade e Acompanhamento Compartilhado (próxima prioridade)

Objetivo: distinguir o titular administrativo de cada TAG, os vínculos verificados com diferentes identidades e os destinatários autorizados de acompanhamento. Preservar múltiplas vinculações legítimas (inclusive números da mesma pessoa e familiares), sem confundir associação/verificação com prova de propriedade exclusiva ou direito automático a dados privados. Manter recuperação simples e segura quando o número de WhatsApp mudar, for perdido, cancelado ou roubado. Segurança e gestão de vínculos gratuitas para Free e Premium; notificações privadas automatizadas dependem da cobertura válida da TAG. Concluir antes da ativação das assinaturas.

### Escopo planejado

1. Auditar os vínculos múltiplos e a resolução confiável da identidade WhatsApp (PN/LID). Distinguir aliases da mesma identidade de números e perfis genuinamente distintos. Uma TAG pode constar como verificada em mais de um perfil, sem atribuir automaticamente titularidade administrativa a todos. Propor identidade interna persistente, independente do número, e migração não destrutiva; não eleger titular por antiguidade nem excluir vínculos automaticamente. Titular administrativo é um papel na KODA, não declaração de propriedade legal da conta no jogo.
2. Transferência convencional: nova verificação da TAG pelo token do Clash mais autorização pelo número antigo, com confirmação explícita e sessão temporária de uso único. Revogar o papel administrativo anterior atomicamente após sucesso, sem apagar vínculos legítimos. Revisar autorizações de acompanhamento explicitamente na transferência.
3. Recuperação de emergência: prova de controle da TAG pelo Clash e código de recuperação previamente emitido, de uso único, armazenado apenas de forma criptograficamente protegida. E-mail de recuperação opcional em etapa posterior, após definição do fluxo de verificação. Sem depender exclusivamente do telefone perdido.
4. Recuperação excepcional: nova verificação do Clash, aviso ao titular anterior sem expor dados do novo contato, análise adicional e período de segurança a definir (referência inicial de 24–48 horas). Contestação exige revisão segura; mero decurso de prazo ou posse do token do Clash não transfere automaticamente o perfil ou assinatura.
5. Separar transferência de uma TAG de migração de todo o perfil. A migração integral exige prova adicional e preservação controlada das preferências, ordem de contas/clãs e, futuramente, da assinatura; não transfere privilégios administrativos de grupos por presunção nem concede acesso a outras TAGs sem validação apropriada.
6. Implementar limites de tentativas, expiração e revogação de sessões, notificações de segurança, auditoria sem segredos, proteção transacional contra concorrência e impedimento de consultas e envios redundantes por TAG/destinatário/janela. Entregas intencionais a destinatários distintos e autorizados não são duplicidades. Não armazenar tokens do Clash, pedir senha do Supercell ID ou códigos SMS. Somente disputa real de titularidade ou autorização inválida exige contenção proporcional e revisão; múltiplos vínculos legítimos não são motivo de bloqueio. Não suspender automaticamente contas sem conflito do mesmo perfil.
7. Homologar com os dois números pessoais e contas do responsável, incluindo Lethis e Bella após confirmar as identidades; simular perda de acesso, contestação, código inválido/reutilizado, migração interrompida, concorrência, reinício, revogação, ordem e preferências preservadas, e ausência de acesso indevido ou duplicidade por destinatário. Testar também dois números do mesmo titular, acompanhamento por terceiro autorizado, aceite/recusa de convite, revogação, TAG sem cobertura, fim do plano, limites e compartilhamento da consulta. Testes em SQLite temporário antes da homologação controlada. Nenhuma migração em massa sem plano, backup e aceite.

### Acompanhamento compartilhado — decisão de produto aprovada

- Manter assinatura vinculada à identidade pagadora e capacidade comercial de cinco TAGs por R$ 7,90/mês e R$ 1,90 por TAG adicional; isenção institucional planejada preservada. Uma TAG coberta consome uma única vaga no plano que a cobre, independentemente da quantidade de destinatários autorizados. Não cobrar uma nova assinatura apenas para receber o acompanhamento delegado. Definir regras de colisão quando a mesma TAG constar em mais de um plano, sem duplicar automaticamente cobranças ou direitos.
- Separar três conceitos: vínculo/verificação da TAG (controle demonstrado naquele momento, não propriedade exclusiva), titular administrativo da TAG na KODA (gerencia autorizações e transferência) e acompanhante autorizado (recebe apenas as notificações daquela TAG). Não exigir Premium próprio do acompanhante nem liberar benefícios para suas outras contas por delegação.
- No /jogador | /player, permitir que o titular convide outro número e que o destinatário aceite expressamente no seu próprio WhatsApp/painel seguro. Revogar acesso a qualquer momento, sem remover vínculo gratuito legítimo. Convites temporários, vinculados à TAG e ao destinatário, sem divulgar telefones, tokens ou dados de outras contas. Acompanhamento não concede acesso ao jogo, à assinatura, às permissões administrativas de grupo ou ao perfil integral do titular.
- Respeitar o fuso, opt-in, cadência, frequência e limite diário de cada destinatário. Consolidar pendências por destinatário, revalidar cobertura e autorização antes de cada envio, cessar imediatamente futuros envios após revogação ou perda de cobertura e compartilhar consultas/cache por TAG quando os dados permitirem. Usar ledger persistente por identidade destinatária e janela/evento, sem reprocessar entrega ambígua; planejar teste de concorrência e reinício.
- Limite de destinatários: proposta inicial de até dois adicionais por TAG, além do titular, ainda não aprovada. Definir proteção contra abuso e custo operacional na Sprint 5. Alterar o limite sem remover vínculos gratuitos. Não ativar acompanhamento com base apenas na existência de vínculo verificado, sem consentimento e cobertura.
- Exemplo de aceite: dois números da mesma pessoa ou um familiar/acompanhante autorizado recebem a agenda referente à mesma TAG; cada um mantém configurações próprias. Uma única vaga e consulta compartilhada quando possível; nenhum acesso às demais contas. A titularidade original da TAG permanece inalterada. Vínculos antigos de múltiplas pessoas são preservados e regularizados sem concessão automática de acesso Premium.

**Sequência preliminar:** RC1 auditoria, identidade, papéis e cobertura; RC2 delegação, transferência e recuperação; RC3 migração de perfil, integração segura da agenda e dos lembretes, testes e homologação. Decisões técnicas finais, meios de recuperação e operação excepcional serão aprovados no Sprint Brief específico ao abrir a Sprint 5. E-mail de recuperação pode ser entregue posteriormente. Nenhuma assinatura real será criada para testar a migração.

## Ordem de execução vigente

| Sprint | Prioridade |
|---|---|
| 1–3 | Entregas anteriores preservadas; pendências registradas |
| 4 | Player Premium — concluir Agenda Inteligente; ranqueadas e reconhecimento preservados no plano |
| 5 | Segurança, Titularidade e Acompanhamento Compartilhado — pré-requisito do lançamento pago |
| 6 | KODA Creators |
| 7 | Assinaturas, pagamentos, direitos persistentes e comissões por pagamento |
| 8 | Homologação integral, política de transição e lançamento comercial explícito |
| 9 | Internacionalização / PayPal USD |

**Próxima ação:** continuar o piloto real da agenda nas contas elegíveis pela política atual do RC6, sem alterar vínculos existentes; registrar o aceite antes de abrir a Sprint 5.

---

# Atualização de prioridades — 17/12/2026 (BRT) — Sprint 4 / RC8

Este registro complementa o adendo anterior e prevalece sobre a descrição de piloto individual como única modalidade. Mantém o histórico e as decisões de segurança, monetização e acompanhamento compartilhado; não constitui confirmação de deploy.

## Entregas implementadas e verificadas

| Entrega | Situação em 17/12 |
|---|---|
| Painel pessoal /jogador / /player em grupo aprovado; link privado de uso limitado; ordem de contas e clãs e seleção de acompanhamento | Implementado; ordem do /perfil e acesso ao painel observados em produção piloto |
| Agenda de Guerra, CWL, Raid Weekend e Jogos do Clã (quando há evidência suficiente) | Implementada; agenda de guerra e atualização após ataques recebidas no WhatsApp real do piloto; demais eventos em testes e observação |
| Fuso IANA individual, até dois horários de agenda/dia, opt-in/opt-out, limites e intervalo mínimo | Implementado; proteção de intervalo observada no piloto |
| Resultados individuais de ataques, participação e prazos por conta/evento; guerra e CWL simultâneas em clãs distintos | RC6-r1 implementada e testada; confirmação de múltiplos eventos em campo ainda pendente |
| Ranqueada semanal | RC7-A/B/D implementadas; evidência real de Lethis e reconciliação do ataque, troféus e posição; prazo previsto, identificado como estimativa |
| Lenda I | RC7-C/D: leitura real do histórico de Mihawk; cobertura somente observada, sem saldo restante confiável ou alerta independente |
| Beta aberto Player Premium | RC8 implementada, TypeScript e 892 assertions de 11 suítes aprovados no Windows; aguardando commit, deploy e ativação controlada |

## Decisões vigentes do beta

- Disponibilizar gratuitamente para jogadores de grupos autorizados que aderirem pelo /jogador ou /player. Até cinco primeiras contas elegíveis por perfil; exigir seleção explícita de conta(s), agenda habilitada, fuso válido e salvamento. Ranqueada depende da preferência correspondente. Não ativar automaticamente os usuários nem reaproveitar consentimento de piloto.
- Preservar a ordem personalizada, os vínculos existentes e todas as consultas gratuitas. Vínculos múltiplos/conflitantes seguem temporariamente fora da automação; não presumir fraude nem alterar titularidade. Nenhum preço exposto, cobrança, assinatura comercial, enforcement ou isenção institucional ativada.
- Janela beta inicial proposta de sete dias, sujeita à decisão operacional (máximo técnico de 14 dias por janela). Coorte identificada pelo início UTC; alterar o início requer nova adesão. Separar chaves de acesso, agenda e ranqueada; desabilitar piloto individual durante beta.
- Worker único, um perfil por tick serializado de 15 s, lotes de até 32 inscrições e até 24 chamadas lógicas por perfil/ciclo. Janela local de até 30 min para recuperação do horário; em sobrecarga, coleta inconclusiva ou indisponibilidade pode haver omissão. Nunca prometer entrega exata. Revalidar grupo, vínculo, elegibilidade, consentimento e limite imediatamente antes do envio.
- Silêncio se não houver pendência comprovada; resultados concluídos podem acompanhar uma pendência, mas não disparam por si sós. Lenda I permanece contexto observado quando acompanhado de pendência confirmada. Ledgers persistentes impedem reenvio automático de tentativa incerta; ACK não prova leitura.
- Acompanhamento por relatório agregado `src/scripts/report-player-beta.ts`, logs do worker, feedback dos usuários e teste específico de Lenda I com Mihawk. Comparar dados e virada diária com o jogo; validar CWL/raides/Jogos do Clã em eventos naturais e cobertura de fontes em clãs diferentes.

## Próximas prioridades

1. Publicar v0.24.0 (RC8) somente após commit, backup, validação VPS e configuração explícita do beta. Anúncio de release único por versão; campanha de imagem do Jogador Premium programada para 17/12 às 09h BRT após aceite e autorização pela CLI (grupos externos aprovados com presença recente e canal oficial).
2. Homologação em produção: opt-in em novos perfis, horários locais de regiões distintas, limites e desempenho sob carga, evidência de entrega, eventos reais e correções encontradas no beta.
3. Reconhecimento e incentivo personalizado — próximo incremento da Sprint 4; banco de frases aprovadas, reconhecimento baseado em eventos/dados verificáveis, opt-in, frequência e integração sem spam. Não anunciar como disponível hoje. Lembretes independentes de inscrição e ataques ranqueados aguardam homologação de calendário/evidência e regras de frequência; nunca inferir inscrição ausente de uma falha de API.
4. Sprint 5 — Segurança, Titularidade e Acompanhamento Compartilhado, nos termos já aprovados no adendo anterior; antes de monetização real. Preservar recuperação de número e múltiplos destinatários autorizados, sem cobrança duplicada da TAG coberta.
5. Estabilização paralela do coletor: diagnóstico v1 com logs locais e teste de 22 assertions aprovado no Windows; confirmar instrumentação em ciclos reais, retenção, resumo automático e causa de fontes omitidas (especialmente Gaming Dynasty NP). Não classificar `last_success_at` como evidência de conteúdo coletado. Collector 2.0 para notícias/novidades oficiais do jogo no canal permanece evolução planejada; não incluído na RC8.

**Ordem comercial preservada:** Sprint 6 KODA Creators; Sprint 7 assinaturas/pagamentos e direitos; Sprint 8 homologação integral/transição/lançamento; Sprint 9 internacionalização/PayPal USD.


---

# Atualização de prioridades — 17/12/2026 (BRT) — continuidade após RC8-r2

Este adendo prevalece sobre as prioridades anteriores conflitantes, sem apagar o histórico. RC8-r2 (1f7a9cf) implantado na homologação VPS; agenda ranqueada simplificada e meta dos Jogos do Clã configurada ou fallback de 10.000 pontos. A campanha de Jogador Premium teve canal confirmado e 59 grupos processados com status uncertain, sem ID persistido; entregas visualmente observadas, sem comprovação individual integral.

## Ordem de execução

- Concluir a Sprint 4, preservando o beta e suas pendências de homologação e reconhecimento/incentivo; não abrir novas frentes simultâneas.
- Próxima intervenção autorizada: Sprint 5 — identidade KODA, recuperação de acesso e números adicionais autorizados. Priorizar o caso Bella; depois homologar Lethis e Nemesis. Inspecionar vínculos antes de qualquer alteração; não remover registros nem transferir por TAG pública apenas.
- Sprint 6 — KODA Creators; Sprint 7 — assinaturas, pagamentos, direitos e comissões; Sprint 8 — homologação, transição e lançamento; Sprint 9 — internacionalização / PayPal USD. Preservar escopos anteriores. Pendências da Sprint 4 permanecem registradas; a intervenção de identidade tem precedência sobre novos incrementos.
- Sprint futura — Stability & Observability (numeração e janela a definir, sem interromper a intervenção atual). Antes do lançamento pago, avaliar riscos residuais que afetem cobrança, direitos e operação; /grupos não é fonte de faturamento.

## Sprint 5 — delimitação de produto

A segurança protege a identidade, permissões e assinatura da KODA, não arbitra propriedade, roubo ou acesso ao jogo. Preservar validações existentes da Clash API, sem criar novas exigências de propriedade do jogo para recuperação KODA. Separar identidade persistente, números autorizados e TAGs monitoradas; assinatura e vigência pertencem à identidade pagadora. Proposta: número principal autoriza número adicional mediante convite temporário e aceite; recuperação sem número antigo por código de recuperação previamente emitido ou atendimento administrativo com evidência independente de controle da identidade KODA. TAG pública, nome e simples alegação não bastam. Sem evidência suficiente, não transferir. Revogar número perdido e sessões, auditar alterações, limitar tentativas, preservar configurações, vínculos e direitos. Meios finais e limites sujeitos a aceite antes da implementação. Não solicitar senha ou código Supercell ID. Não promover compartilhamento de credenciais do jogo; números adicionais e delegação referem-se exclusivamente ao serviço KODA.

Manter R$ 7,90 por cinco TAGs e R$ 1,90 por adicional como modelo planejado; uma TAG coberta consome uma vaga por plano, não por número autorizado. Delegação restrita à TAG, sem acesso ao faturamento ou outras contas. Não criar cobranças reais nesta sprint. Migração transacional, backup, testes de concorrência, revogação e recuperação antes de homologação.

## Sprint futura — Stability & Observability

Priorizar diagnóstico de /grupos, comunicados e coletor Facebook, um módulo por vez. Aproveitar COLLECTOR-DIAGNOSTICS-V1 e logs existentes. Instrumentar etapas críticas com IDs de correlação, versões, estados, tempos, erros e evidências de origem; ativação seletiva, redação de segredos/PII, rotação e limites. Reproduzir, coletar evidências, investigar causa raiz, pesquisar documentação/código/issues, corrigir de forma direcionada e homologar em ambiente real. Testes simulados não comprovam estabilidade em produção. Não criar patches especulativos, não reenviar comunicados incertos. Investigar relação entre inventário e ACK sem presumir causa comum. Nenhuma implementação de diagnóstico autorizada nesta etapa.

## Política de documentação

Priorizar ROADMAP.md (prioridades), SPRINT-BRIEF.md (escopo ativo), DEVELOPMENT-GUIDELINES.md (regras), INCIDENTS.md (evidências e causas), RELEASES.md (entregas) e documentos técnicos consolidados por módulo, como ANNOUNCEMENTS.md. Evitar novos arquivos por RC; consolidar gradualmente os existentes após verificar conteúdo, referências e histórico Git. Não apagar arquivos automaticamente. Registrar a metodologia de diagnóstico nas diretrizes quando a sprint correspondente for aberta.

---

# Command Center — Atualização de 25/12/2026

**Status:** Atualizado em 26/12/2026 — integração GitHub e homologação visual concluídas; confirmação HTTP final pendente.

## Motor visual e manutenção

- [x] Consolidar alterações locais de CWL e rastreamento.
- [x] Auditar autoria, cabeçalhos e comentários do inventário original de 248 arquivos.
- [x] Implementar motor visual compartilhado e integrar a landing da KODA.
- [x] Validar TypeScript e build de produção após H.4.
- [x] Integrar a branch de manutenção ao GitHub (PRs #1–#12; HEAD 3ed54a9).
- [ ] Registrar a confirmação final do deploy exclusivo do Command Center e HTTP 21/21 na VPS.
- [x] Homologar visualmente Spotlight, Scroll Reveal, navegação e responsividade.
- [x] Homologar Royal Edition: Energy, Voltage, Ascension e Particles; J.6O aprovada em 10/10 verificações.
- [ ] Validar especificamente movimento reduzido, navegação por teclado e acessibilidade.
- [ ] Avaliar integração operacional do predicado de elegibilidade de coleta em intervenção própria.

## Continuidade

Preservar as pendências anteriores de localização do histórico de novidades, roadmap público e PNGs. Este adendo trata exclusivamente do site e não altera as prioridades, versões ou operação do bot KODA.

## Continuidade — 26/12/2026

- [x] Consolidar RELEASES.md e preparar o catálogo público v1.5.0.
- [ ] Integrar e publicar a atualização documental; verificar versão no rodapé e catálogo nos três idiomas.
- [ ] R.29: investigar o vídeo oficial não entregue ao canal da KODA, sem reenvio automático ou alteração especulativa. Intervenção operacional delimitada, sem reordenar as sprints de produto.

As prioridades comerciais e de produto dos adendos anteriores permanecem inalteradas. O lançamento Premium depende de aprovação comercial e homologação dos pagamentos e direitos. Não publicar preços antecipadamente. As pendências de eventos naturais, identidade, beta, coleta e entrega não são encerradas pela homologação visual do site.
