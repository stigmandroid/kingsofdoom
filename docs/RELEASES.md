# RELEASES — Kings of Doom Command Center

Histórico oficial de versões. Atualizado em 29/12/2026. A v1.5.0 está integrada ao GitHub e homologada visualmente; publicação do catálogo atualizado permanece pendente sem confirmação específica. Em 29/12 foi implantada e homologada a manutenção de negociação automática de idioma, sem incrementar versão pública.

**Manutenção técnica — negociação automática de idioma (29/12/2026):** commit `563ab93`, PR #16, merge `a16af76`. PT-BR/EN/ES por preferência do navegador quando a URL não tem prefixo; EN para ausência de correspondência, prefixo explícito prevalece, sem cookie novo. Windows 131 checks e regressões i18n/landing/Studio, build e deploy VPS aprovados; domínio público confirmado em sete variantes de Accept-Language, /koda e precedência de prefixo. Evidências, incidente de junction Turbopack e revisão de dependências em SITE-I18N.md. Não anunciar nova versão por esta manutenção.

---

## v1.5.0 — Shared Visual Experience & Source Maintenance

Data de preparação: 2026-12-25

Homologação visual: 2026-12-26

Consolidação do motor visual compartilhado, identidade exclusiva Royal Edition para a escalação competitiva e manutenção técnica do Command Center.

- **Motor visual compartilhado** (Técnico): Centralização dos efeitos em components/effects, incluindo a landing da KODA, sem controle independente de Spotlight e revelação; demonstrações e Studio preservados.
- **Identidade visual do portal** (Melhoria): Iluminação ambiental suave, partículas, profundidade e transições consistentes; remoção dos raios diagonais estáticos e do corte horizontal na página de novidades.
- **Entrada dos personagens** (Melhoria): Entrada lateral animada da KODA e do Lúcifer na Home.
- **Spotlight compartilhado** (Melhoria): Intensidade reduzida a 30% da referência original, com destaque na superfície ativa mais interna e iluminação externa discreta.
- **Bordas e elevação** (Melhoria): Bordas douradas e reflexos discretos; elevação de 7 px nos cards independentes e 2 px nas linhas, sem deslocar containers estruturais.
- **Scroll Reveal** (Melhoria): Revelação progressiva de 1,1 s, escalonamento de 70 ms limitado a 280 ms e nova revelação ao reabrir seções expansíveis.
- **Navegação entre páginas** (Correção): Retorno imediato ao topo nas mudanças de rota, preservando rolagens suaves explicitamente solicitadas.
- **Reflexos na navegação** (Melhoria): Reflexo luminoso nos controles de recrutamento, seletor de clãs, menu mobile e atalhos do rodapé.
- **Padronização das páginas** (Melhoria): Aplicação do motor compartilhado na Home, guerras e histórico, CWL, eventos, membros, landing KODA e novidades; refinamento de tabelas, cards e estados de indisponibilidade.
- **Royal Edition** (Funcionalidade): Identidade exclusiva da escalação competitiva da CWL, com borda dourada permanente, fundo levemente dourado e quatro efeitos complementares.
- **Royal Energy** (Funcionalidade): Quatro segmentos luminosos sincronizados, separados por 25% do perímetro arredondado.
- **Royal Voltage** (Funcionalidade): Descargas elétricas douradas discretas em substituição ao Royal Inferno experimental, com 3 a 5 instâncias ativas distribuídas pelo perímetro e frequência ampliada.
- **Royal Ascension** (Funcionalidade): Entrada sequencial de titulares e reservas, preservando iluminação dourada da borda e acrescentando reflexo diagonal interno de 700 ms, iniciado 120 ms após a entrada de cada card.
- **Royal Particles** (Funcionalidade): Partículas douradas ascendentes contínuas, distribuídas por toda a altura do painel, sem pulsos coletivos.
- **Responsividade dos efeitos** (Melhoria): Contornos arredondados respeitados, efeitos proporcionais em telas menores e ausência de rolagem horizontal na homologação visual.
- **Ciclo de vida dos efeitos** (Técnico): Controle de animação por visibilidade, limpeza de recursos e tratamento de preferência por movimento reduzido; teste específico de acessibilidade ainda pendente.
- **Auditoria do código-fonte** (Técnico): Revisão do inventário original de 248 arquivos, padronização de autoria e revisão direcionada de cabeçalhos e comentários, preservando o padrão existente.
- **CWL e respostas da API** (Correção): Tratamento direcionado de respostas esperadas de guerra privada ou CWL indisponível, mantendo diagnóstico de IP inválido e erros inesperados.
- **Elegibilidade de coleta** (Técnico): Predicado restringido a motivos ativos de evento competitivo ou usuário; motivos exclusivamente organizacionais ou legados não bastam. Integração operacional ainda requer avaliação própria.
- **Homologação e integração** (Técnico): TypeScript e build Next.js 16.2.11 aprovados, 66/66 páginas estáticas; PR #12 integrado ao main (3ed54a9). Homologação visual final J.6O: 10/10, incluindo mobile. Validação HTTP final da VPS ainda não apresentada.

---

## v1.4.0 — KODA Premium Experience & Global Localization

Data de preparação: 2026-12-23

Nova experiência pública da KODA, apresentação dos planos Premium e ampliação da internacionalização do Command Center em português, inglês e espanhol.

- **Nova página pública da KODA** (Funcionalidade): Landing redesenhada com identidade própria, apresentação dos planos Free, Jogador Premium e Clã Premium, benefícios e exemplos de uso no WhatsApp.
- **Demonstrações interativas dos planos** (Funcionalidade): Experiências demonstrativas de recursos para jogadores e clãs, com isolamento das demonstrações e conteúdo localizado.
- **KODA Studio** (Funcionalidade): Prévia de cards, temas e personalizações visuais, com contrato de geração PNG e personalização R7 preservados.
- **Internacionalização do Command Center** (Funcionalidade): Interface em português do Brasil, inglês e espanhol, com idioma determinado pela URL, navegação e rodapé localizados e glossário centralizado de termos do Clash.
- **Localização das páginas internas** (Melhoria): Painel, guerras e histórico, CWL e inteligência competitiva, eventos, Jogos do Clã, Raide de Fim de Semana, membros, perfis e interface de novidades receberam traduções de títulos, tabelas, estados, botões e indicadores.
- **Formatação e nomenclatura** (Melhoria): Datas, números e terminologia do jogo adaptados ao idioma, preservando nomes próprios de jogadores e clãs.
- **Centralização do painel principal** (Correção): Correção do alinhamento horizontal do card de descrição, observada na versão em espanhol.
- **Validação local** (Técnico): Testes da landing nos três idiomas, demonstrações, Studio PNG, personalização R7 aprovados; TypeScript e build de produção concluídos.
- **Escopo de localização remanescente** (Técnico): Tradução integral do histórico antigo de novidades, roadmap público, mensagens secundárias e PNGs originais permanece para revisão; a experiência visual compartilhada foi homologada na v1.5.0.

---

## v1.3.0 — Histórico da CWL e perfis dos clãs

Data registrada: 2026-12-15

As edições arquivadas da CWL ganharam detalhes por rodada e acesso ao resultado do Passe de Temporada. O rodapé também ganhou atalhos para abrir os clãs no jogo.

- **Promoções e rebaixamentos por edição da CWL** (Correção): A classificação histórica usa a liga disputada em cada edição e aplica os cortes vigentes naquela data, incluindo as regras temporárias de 2026 e a mudança de outubro.
- **Rodadas e confrontos das edições arquivadas** (Funcionalidade): O histórico mostra o placar por rodada e dá acesso aos confrontos preservados, com os ataques e resultados dos jogadores. O link de volta mantém a edição selecionada.
- **Vencedores do Passe de Temporada no histórico** (Funcionalidade): Cada edição exibe o vencedor oficial registrado para aquele clã. Quando a lista original de participantes foi preservada, também é possível rever a animação do sorteio.
- **Perfis dos clãs no rodapé** (Melhoria): Os botões compactos de K.O.D. e K.O.D.rec exibem o brasão e a liga atual da CWL e abrem os perfis no Clash of Clans. O rodapé se adapta a telas menores.
- **Ícone da liga atual no painel do clã** (Melhoria): O painel inicial mostra o ícone ao lado do nome da liga da CWL, de acordo com a divisão atual de cada clã.

---

## v1.2.0 — Recrutamento e convocação da CWL

Data registrada: 2026-12-13

O site ganhou um contato direto para recrutamento e uma ordem sugerida para preencher vagas na CWL com base no desempenho competitivo.

- **Recrutamento pelo WhatsApp** (Funcionalidade): O botão Quero entrar está na navegação do desktop e do celular. Ele abre o contato de recrutamento com uma mensagem pronta que identifica o site como origem.
- **Contatos da KODA padronizados** (Melhoria): A página da assistente usa a marca KODA no feminino e botões com o ícone oficial do WhatsApp. O botão Conhecer a KODA abre a conversa com a assistente.
- **Ordem de convocação para vagas na CWL** (Funcionalidade): O card Fora da escalação sugerida apresenta primeiro os elegíveis sem vaga e organiza os demais por tamanho da amostra e desempenho competitivo dentro de cada grupo. A liderança pode consultar as métricas e os requisitos que faltaram antes de decidir.
- **Diferenças de destruição no comparativo da CWL** (Correção): A análise individual mostra a diferença de destruição média na escala correta de pontos percentuais.

---

## v1.1.0 — Arsenal do jogador e Jogos do Clã

Data registrada: 2026-12-12

O perfil do jogador ganha a aba de Equipes e um Arsenal completo. K.O.D. e K.O.D.rec passam a contar com uma rotina mensal para os Jogos do Clã.

- **Equipes no Arsenal** (Funcionalidade): A nova aba reúne as Equipes (Squads), com ícones próprios e indicação do nível ou do estado bloqueado.
- **Coleções completas em três idiomas** (Melhoria): As sete categorias exibem os itens do catálogo, inclusive os ainda bloqueados. Os nomes acompanham o idioma do site em português, inglês e espanhol.
- **Portal Portátil, Machado Nevado e Feitiço Heroico** (Funcionalidade): O Arsenal inclui os novos assets e exibe o Machado Nevado entre os equipamentos lendários, antes dos épicos e comuns.
- **Centro de Vila 19 nos cards** (Correção): O ícone do CV19 recebeu ajustes de tamanho e centralização nos cards de jogadores.
- **Rotina mensal dos Jogos do Clã** (Funcionalidade): O site agenda referências antes da abertura, coleta pontuações a cada 15 minutos e reconcilia o resultado antes de arquivar. A primeira validação completa está prevista para a edição de dezembro.

---

## v1.0.0 — KODA Competitive Command Center

Data registrada: 2026-09-21

Transformação da página inicial no centro de inteligência competitiva do ecossistema Kings of Doom, conectando dados históricos de K.O.D. e K.O.D.rec à KODA para avaliar elegibilidade, classificar jogadores, sugerir escalações e identificar necessidades reais de recrutamento.

- **KODA Competitive Command Center** (Funcionalidade): A página inicial foi transformada em um Command Center competitivo, reunindo contexto do clã, guerra atual e inteligência KODA em uma única experiência.
- **Home contextual por clã** (Funcionalidade): As rotas /[locale]/clans/kod e /[locale]/clans/kod-rec passaram a representar a Home oficial de cada clã, utilizando o contexto selecionado na Navbar como fonte única das informações exibidas.
- **Contexto unificado pela Navbar** (Melhoria): O seletor de clãs da navegação passou a controlar todo o contexto da Home, incluindo guerra atual, informações do clã e formação competitiva apresentada pela KODA.
- **Nova identidade visual da Home** (Funcionalidade): A Home recebeu um novo Hero oficial com KODA, King e identidade Kings of Doom, consolidando a mensagem Dados vencem guerras como conceito central do Command Center.
- **Guerra Agora** (Funcionalidade): A Home passou a apresentar um resumo compacto da guerra atual do clã selecionado, incluindo placar, estrelas, destruição, ataques realizados e tamanho da guerra.
- **Informações do Clã** (Funcionalidade): A página inicial passou a reunir identidade, nível, membros, liga e pontos do clã selecionado em um card compacto integrado ao Command Center.
- **Pool competitivo unificado** (Funcionalidade): K.O.D. e K.O.D.rec passaram a formar um único pool competitivo para análise da KODA, permitindo que desempenho determine a formação da CWL independentemente do clã cotidiano do jogador.
- **Janela competitiva móvel de 30 dias** (Funcionalidade): A inteligência competitiva passou a utilizar evidências recentes dentro de uma janela móvel de 30 dias, evitando que desempenho histórico antigo tenha peso permanente sobre as decisões atuais.
- **Motor de elegibilidade KODA** (Funcionalidade): A KODA passou a avaliar elegibilidade antes da classificação, exigindo amostra competitiva mínima e padrões objetivos de participação, estrelas, destruição e taxa de triplas.
- **Estados de elegibilidade** (Funcionalidade): Os jogadores passaram a ser classificados como elegíveis, provisórios ou inelegíveis, separando insuficiência de evidências de desempenho efetivamente abaixo dos critérios competitivos.
- **Classificação competitiva** (Funcionalidade): Os jogadores elegíveis passaram a ser ordenados por critérios competitivos objetivos, considerando taxa de triplas, média de estrelas, destruição, confiabilidade e volume de ataques.
- **Formação sugerida pela KODA** (Funcionalidade): A KODA passou a distribuir automaticamente os jogadores elegíveis entre as formações competitivas de K.O.D. e K.O.D.rec, respeitando a ordem de classificação.
- **Titulares e reservas** (Funcionalidade): A arquitetura competitiva passou a suportar até 15 titulares e 3 reservas por clã, utilizando exclusivamente jogadores que atendem aos critérios definidos.
- **Vagas competitivas reais** (Funcionalidade): A KODA não completa escalações artificialmente quando não existem jogadores elegíveis suficientes, preservando vagas abertas e evidenciando a necessidade real de recrutamento.
- **Necessidade de recrutamento** (Funcionalidade): O Command Center passou a calcular automaticamente quantas vagas competitivas permanecem abertas para titulares e reservas.
- **Integração com os arquivos históricos** (Técnico): A inteligência competitiva utiliza os dados históricos persistidos de CWL e guerras normais como evidência para avaliação dos jogadores.
- **Separação entre elegibilidade, ranking e alocação** (Técnico): O motor competitivo foi dividido em etapas independentes de evidência, elegibilidade, classificação e alocação, permitindo evolução futura sem acoplamento das regras.
- **Identidade visual unificada** (Melhoria): Hero e Navbar passaram a utilizar o mesmo logotipo oficial do K.O.D. como fonte visual canônica da aplicação.
- **Validação em produção** (Técnico): A nova Home e o motor competitivo foram validados utilizando a base histórica real do ambiente de produção.

---

## v0.9.9 — KODA Public Experience & Assistant Identity

Data registrada: 2026-09-18

Evolução da presença pública do assistente oficial Kings of Doom, consolidando a transição de COC Bot para KODA — Kings of Doom Assistant — com nova identidade visual, landing page redesenhada, personagem oficial, animações, exemplos reais de uso no WhatsApp e integração refinada à navegação do Command Center.

- **KODA — Kings of Doom Assistant** (Funcionalidade): A experiência pública passou a utilizar oficialmente a identidade KODA, consolidando o assistente como produto próprio do ecossistema Kings of Doom.
- **Landing pública completamente redesenhada** (Melhoria): A página /[locale]/cocbot recebeu uma nova composição visual, reorganização de conteúdo, maior destaque para funcionalidades atuais e uma apresentação mais clara da proposta de valor da KODA.
- **Personagem visual oficial da KODA** (Funcionalidade): A página passou a utilizar a personagem oficial da KODA como elemento central da identidade, criando uma presença visual própria e reconhecível para o assistente.
- **Hero animado da KODA** (Melhoria): O Hero recebeu efeitos de iluminação, anéis e movimento suave, aproximando sua linguagem visual dos elementos animados utilizados na página principal do Command Center.
- **Exemplos reais do WhatsApp** (Funcionalidade): A landing passou a exibir screenshots reais de alertas, eventos e interações da KODA no WhatsApp, permitindo visualizar diretamente como o assistente atua dentro dos grupos.
- **Comunicação focada em inteligência e informação** (Melhoria): O conteúdo foi refinado para deixar explícito que a KODA organiza informações, acompanha eventos e mantém o reino informado, sem automatizar a jogabilidade do usuário.
- **KODA na navegação principal** (Melhoria): O item anteriormente identificado como COC Bot na Navbar e no menu mobile passou a utilizar a marca KODA, mantendo a rota pública já existente.
- **Compatibilidade preservada da rota pública** (Técnico): A mudança de identidade foi realizada sem alterar a rota /[locale]/cocbot, preservando links existentes, integrações e compatibilidade com os fluxos já publicados.

---

## v0.9.8 — CWL Season Pass Reliability & Ceremony Experience

Data registrada: 2026-09-12

Fortalecimento do ciclo completo do Passe de Temporada da CWL, corrigindo a associação entre temporada e clã, integrando a criação do evento ao arquivamento definitivo da liga, protegendo o congelamento contra snapshots incompletos e transformando a cerimônia em uma experiência individual exibida quando cada usuário realmente chega à seção do sorteio.

- **Correção do vencedor de temporada anterior** (Correção): O Passe deixou de utilizar simplesmente o último evento persistido do clã como referência, impedindo que o vencedor de uma CWL anterior seja apresentado como resultado da temporada atual.
- **Identidade por temporada e clã** (Técnico): O ciclo do Passe passou a utilizar de forma determinística a combinação season + clanTag, preservando eventos históricos independentes e garantindo que cada clã possua no máximo um sorteio por temporada.
- **Integração com o CWL Archive** (Técnico): O encerramento definitivo da CWL passou a garantir automaticamente a criação do evento do Passe a partir do snapshot histórico completo, reduzindo a dependência da disponibilidade posterior da Clash API.
- **Fallback pós-CWL por temporada correta** (Correção): Quando a Clash API deixa de disponibilizar a temporada encerrada, a rota do Passe passa a utilizar a última CWL arquivada como fonte oficial da season e consulta exclusivamente o evento correspondente.
- **Agendamento baseado no encerramento real** (Técnico): O horário do Passe passou a ser calculado a partir do endTime real da última guerra da temporada, mantendo o sorteio oficial às 12:00 do dia seguinte no fuso America/Sao_Paulo.
- **Proteção contra snapshot parcial** (Correção): O encerramento da temporada somente é considerado definitivo quando todas as warTags disponíveis foram recuperadas e todas as guerras carregadas estão em warEnded, evitando congelar elegíveis com dados incompletos.
- **Criação idempotente do evento** (Técnico): A criação do Passe pode ser executada repetidamente com segurança, reutilizando o evento existente da mesma season + clanTag e preservando vencedores já sorteados ou revelados.
- **Cerimônia disponível após o horário oficial** (Melhoria): A animação deixou de ficar limitada a uma curta janela após revealAt e passou a permanecer disponível para cada navegador até sua primeira visualização daquela combinação de clã e temporada.
- **Cerimônia iniciada somente quando visível** (Melhoria): A animação oficial agora começa apenas quando o usuário realmente chega à área do Passe na página, utilizando IntersectionObserver para evitar que a cerimônia aconteça fora da viewport.
- **Uma cerimônia por navegador e temporada** (Melhoria): A visualização é registrada em localStorage por clanTag + season, fazendo com que cada navegador veja automaticamente a cerimônia uma única vez e, nas visitas seguintes, acesse diretamente o resultado oficial.
- **Resultado permanece exclusivamente server-side** (Técnico): A mudança visual não altera o sorteio real: o vencedor continua sendo escolhido e persistido exclusivamente no servidor, enquanto o frontend atua somente como camada de apresentação.

---

## v0.9.7 — Player Arsenal Visual System & COC Bot Public Experience

Data registrada: 2026-09-09

Consolidação da identidade visual do Arsenal do Jogador e expansão da presença pública do COC Bot, com padronização dos estados maximizados, correção e enquadramento dos assets, localização completa em Português do Brasil, validação responsiva, landing page mobile-first, integração à navegação institucional e criação da identidade visual oficial do COC Bot.

- **Sistema visual de itens maximizados** (Melhoria): O Arsenal do Jogador passou a utilizar uma linguagem visual consistente para unidades e equipamentos no nível máximo, concentrando o estado em bordas, badges de nível e glow dourado em vez de indicadores textuais de MAX.
- **Dourado oficial para estado máximo** (Melhoria): O dourado #FACC15 foi consolidado como principal cor de destaque para assets maximizados, alinhando Heróis, Equipamentos, Tropas, Feitiços, Máquinas de Cerco e Pets à identidade visual do Command Center.
- **Raridade dos Equipamentos preservada** (Melhoria): A diferenciação entre equipamentos comuns e épicos permanece concentrada no fundo dos cards, utilizando azul para itens comuns e roxo/fúcsia para itens épicos, enquanto o estado maximizado é comunicado pelo contorno dourado.
- **Ajustes individuais de assets** (Técnico): O catálogo central de assets passou a ser utilizado para calibrar escala e posicionamento individual de imagens através de scale, translateX e translateY, evitando alterações globais para corrigir unidades específicas.
- **Correções de enquadramento do Arsenal** (Correção): Foram realizados ajustes individuais de tamanho e posicionamento em Heróis, Equipamentos, Tropas, Máquinas de Cerco e Pets que apresentavam enquadramento inconsistente dentro dos cards.
- **Correção final dos assets do Arsenal** (Correção): Foram substituídos assets incorretos de Tropas, Máquinas de Cerco, Pets e Equipamentos utilizando os recursos disponíveis no Fan Kit, eliminando imagens provisórias, ausentes ou incompatíveis com as unidades exibidas.
- **Localização completa do Arsenal** (Melhoria): Os nomes exibidos em Português do Brasil foram revisados e padronizados em Equipamentos, Tropas, Feitiços, Máquinas de Cerco e Pets, reduzindo divergências entre a nomenclatura interna da API e a apresentação ao jogador.
- **Enquadramento final do Arsenal** (Melhoria): Os assets foram revisados e calibrados individualmente para manter proporção, centralização e peso visual consistentes entre Heróis, Equipamentos, Tropas, Feitiços, Máquinas de Cerco e Pets.
- **Componentes integrados aos ajustes individuais** (Técnico): Os componentes visuais do Arsenal foram atualizados para aplicar corretamente scale, translateX e translateY definidos em config/assets.ts, separando o posicionamento individual dos efeitos de hover e mantendo o catálogo como fonte única de configuração visual.
- **Validação responsiva final do Arsenal** (Melhoria): O Arsenal do Jogador foi revisado e validado em desktop e dispositivos móveis, confirmando consistência de enquadramento, legibilidade, navegação entre categorias e comportamento responsivo dos cards.
- **Landing page pública do COC Bot** (Funcionalidade): Foi criada a primeira página pública do COC Bot em /[locale]/cocbot, apresentando proposta de valor, funcionalidades atuais, próximos recursos, benefícios para lideranças e jogadores e chamadas para contato.
- **Experiência mobile-first do COC Bot** (Melhoria): A landing pública foi construída priorizando dispositivos móveis, com hero responsivo, CTAs de grande área de toque, cards adaptativos e reorganização progressiva para telas maiores.
- **COC Bot na navegação principal** (Funcionalidade): O COC Bot passou a integrar a Navbar e o menu mobile do Kings of Doom Command Center através de uma rota localizada própria.
- **LocaleShell refinado** (Técnico): O LocaleShell passou a excluir da estrutura institucional somente a rota de verificação /[locale]/cocbot/verify/[token], permitindo que a landing pública do COC Bot utilize normalmente Navbar e Footer.
- **Identidade visual oficial do COC Bot** (Funcionalidade): Foi criada a primeira identidade visual oficial do produto, combinando dark navy, slate, dourado e elementos tecnológicos em uma linguagem compatível com o Command Center sem depender visualmente do logotipo do clã.
- **Logotipo oficial do COC Bot** (Funcionalidade): O COC Bot recebeu um logotipo próprio com robô coroado, escudo e wordmark, incluindo versão transparente preparada para utilização na interface web.
- **Hero da landing com identidade oficial** (Melhoria): O mock visual temporário do Hero foi substituído pelo logotipo oficial do COC Bot, reforçando a identificação imediata do produto e a consistência da página.
- **Imagem oficial para perfil do WhatsApp** (Funcionalidade): Foi criada uma composição quadrada específica para o perfil do COC Bot no WhatsApp, utilizando o logotipo oficial sobre fundo dark navy com elementos tecnológicos e iluminação dourada.
- **Direção visual compartilhada** (Técnico): A atualização consolidou uma base visual comum entre o Command Center e o COC Bot: dark navy e slate como estrutura, dourado como destaque principal e cores específicas preservadas apenas quando carregam significado funcional, como raridade de equipamentos.

---

## v0.9.6 — COC Bot Verification Gateway

Data registrada: 2026-09-06

Integração inicial entre o Kings of Doom Command Center e o COC Bot, criando uma experiência web segura para verificação de contas do Clash of Clans, comunicação privada entre as duas aplicações, sessões temporárias e suporte localizado em Português do Brasil e Inglês.

- **Página segura de verificação do COC Bot** (Funcionalidade): Foi criada uma rota dedicada para permitir que jogadores confirmem a propriedade de suas contas do Clash of Clans através de uma interface web temporária integrada ao Command Center.
- **Identificação da conta em verificação** (Funcionalidade): A página de verificação passou a apresentar nome e tag do jogador antes do envio do API Token, deixando explícita qual conta será vinculada ao perfil do usuário no COC Bot.
- **Integração com Clash API Token** (Funcionalidade): O usuário pode informar o API Token gerado pelo Clash of Clans para confirmar a propriedade da conta através do fluxo de verificação iniciado pelo COC Bot.
- **Sessões temporárias de verificação** (Funcionalidade): Cada processo iniciado pelo COC Bot utiliza uma sessão individual e temporária, associando o usuário do WhatsApp à conta Clash que está sendo confirmada.
- **Estados completos da verificação** (Funcionalidade): A interface passou a tratar carregamento, sessão válida, link inválido, sessão expirada e confirmação concluída através de estados visuais próprios.
- **Internacionalização da verificação** (Funcionalidade): A experiência do COC Bot foi integrada ao next-intl do Command Center, com suporte inicial a Português do Brasil e Inglês através das rotas localizadas do portal.
- **Interface independente do Command Center** (Melhoria): As páginas do COC Bot passaram a utilizar uma composição visual própria, sem Navbar e Footer do portal principal, preservando foco, simplicidade e legibilidade no processo de verificação.
- **LocaleShell** (Técnico): Foi criada uma camada de layout capaz de identificar rotas especiais do COC Bot e renderizá-las fora da estrutura visual padrão sem alterar o comportamento das demais páginas localizadas.
- **Gateway privado para sessões do COC Bot** (Técnico): Foi criada uma rota server-side para consultar sessões de verificação diretamente na API privada do COC Bot, mantendo credenciais e segredos exclusivamente no servidor.
- **Gateway privado para confirmação de conta** (Técnico): O envio do Clash API Token é recebido pelo backend do Command Center e encaminhado à API privada do COC Bot sem expor o segredo interno de comunicação ao navegador.
- **Comunicação local entre aplicações** (Técnico): A arquitetura foi preparada para permitir que Kings of Doom Command Center e COC Bot se comuniquem internamente na mesma VPS através de uma API privada não exposta diretamente à internet.
- **Separação entre produto web e automação** (Técnico): O COC Bot permanece como aplicação independente do Command Center, enquanto o portal atua como camada web segura para fluxos que exigem interação fora do WhatsApp.
- **Proteção do Clash API Token** (Técnico): O API Token informado pelo jogador é utilizado exclusivamente durante a tentativa de confirmação e não é persistido pelo Command Center.
- **Experiência mobile-first** (Melhoria): A página de verificação foi construída com foco em dispositivos móveis, considerando que o acesso normalmente será iniciado através de um link recebido diretamente no WhatsApp.

---

## v0.9.5 — War Archive Reliability & Event History UX

Data registrada: 2026-09-01

Fortalecimento da confiabilidade do War Archive e refinamento da experiência histórica do Player Intelligence, corrigindo duplicidades causadas por alterações de horários da Clash API e reorganizando os painéis de Jogos do Clã e Raid Weekend para desktop e dispositivos móveis.

- **Correção de guerras duplicadas** (Correção): O War Archive passou a reconhecer como uma única guerra snapshots de preparation, inWar e warEnded mesmo quando a Clash API altera os horários do confronto durante seu ciclo de vida.
- **Reconciliação da identidade das guerras** (Técnico): A identificação histórica passou a procurar guerras compatíveis pelo clã monitorado, adversário, tamanho da guerra e proximidade temporal antes de gerar uma nova identidade, reduzindo duplicidades provocadas por alterações de timestamps.
- **Snapshots de preparação fora do histórico individual** (Correção): Registros ainda em preparation deixaram de ser apresentados como guerras históricas do jogador, impedindo cards provisórios com zero ataques e zero estrelas.
- **Preservação de participações sem ataque** (Técnico): O filtro do histórico permanece baseado no estado da guerra, preservando corretamente jogadores que participaram de guerras encerradas mesmo quando não utilizaram seus ataques.
- **Limpeza de registro histórico duplicado** (Correção): Um snapshot provisório duplicado identificado após alteração dos horários de uma guerra foi auditado e removido com segurança do SQLite de produção, preservando integralmente o confronto definitivo e seus ataques.
- **Jogos do Clã responsivo** (Melhoria): O painel individual dos Jogos do Clã foi reorganizado para ocupar corretamente a largura disponível, melhorar a leitura em dispositivos móveis e manter uma composição consistente no desktop.
- **Indicadores históricos alinhados** (Melhoria): Os indicadores de Jogos do Clã e Raid Weekend passaram a reservar uma área uniforme para seus rótulos, mantendo os valores alinhados mesmo quando os títulos ocupam quantidades diferentes de linhas.
- **Badges de participação padronizados** (Melhoria): Os contadores de participação dos painéis históricos passaram a utilizar uma linguagem visual consistente entre Guerra, CWL, Jogos do Clã e Raid Weekend.
- **Histórico recente controlado** (Melhoria): Os painéis de eventos passaram a limitar a quantidade de registros recentes apresentados no perfil, preservando o histórico completo no SQLite sem permitir crescimento vertical ilimitado dos cards.
- **Raid Weekend refinado no desktop** (Melhoria): O cabeçalho do Raid Weekend foi reorganizado com o contador de participações alinhado ao título e melhor distribuição dos elementos em telas largas.
- **Fundação para Histórico Completo** (Técnico): A separação entre dados persistidos e registros recentes exibidos no perfil prepara o Player Intelligence para uma futura área completa de histórico com paginação, filtros e evolução temporal.

---

## v0.9.4 — Player Event History & Raid Reliability

Data registrada: 2026-08-31

Expansão do Player Intelligence com histórico individual de Jogos do Clã e Raid Weekend, reorganização da área histórica dos jogadores e fortalecimento da persistência de Raid Weekend para preservar continuamente participação e desempenho dos membros.

- **Histórico individual dos Jogos do Clã** (Funcionalidade): O perfil do jogador passou a apresentar as participações históricas nos Jogos do Clã, incluindo pontuação, média, melhor resultado, posição e temporadas recentes.
- **Histórico individual de Raid Weekend** (Funcionalidade): O Player Intelligence passou a reconstruir a participação individual nos Raid Weekends diretamente a partir dos registros persistidos no Raid Archive.
- **Métricas individuais de Raid Weekend** (Funcionalidade): O perfil passou a apresentar Capital Gold acumulado, ataques utilizados, ataques disponíveis, taxa de utilização, melhor saque, média por Raid e média por ataque.
- **Participações recentes em Raid Weekend** (Funcionalidade): Os Raid Weekends arquivados passaram a ser apresentados cronologicamente no perfil, permitindo acompanhar ataques e Capital Gold de cada participação.
- **Player Intelligence reorganizado** (Melhoria): A área de histórico foi reorganizada para apresentar Guerra e CWL lado a lado, mantendo Jogos do Clã e Raid Weekend agrupados em uma coluna compacta dedicada aos eventos.
- **Player Raid History Service** (Técnico): Foi criada uma camada dedicada para reconstruir o histórico individual de Raid Weekend através das tabelas raid_weekends e raid_weekend_members.
- **Persistência cumulativa protegida** (Técnico): O UPSERT dos participantes de Raid Weekend passou a preservar os maiores valores cumulativos já observados para ataques, limites e Capital Gold, evitando regressões causadas por snapshots posteriores incompletos.
- **Preservação permanente de participantes** (Técnico): Participantes já observados em um Raid Weekend permanecem no arquivo histórico mesmo que deixem posteriormente o clã ou não apareçam em snapshots seguintes.
- **Raid Collector Runner** (Técnico): Foi criado um runner independente do Next.js para permitir a execução agendada do Raid Collector diretamente pelo servidor.
- **Comando dedicado de coleta** (Técnico): O projeto passou a disponibilizar o comando npm run raid:collect para execução e futura automação do coletor de Raid Weekend.
- **Build de produção validado** (Técnico): A integração dos históricos individuais, persistência protegida e runner do Raid Collector foi validada com sucesso no build de produção do Next.js 16.2.11.

---

## v0.9.3 — Clan Games Intelligence

Data registrada: 2026-08-29

Expansão do Event Intelligence com a primeira estrutura persistente dos Jogos do Clã, incluindo histórico por temporada, participantes preservados, coleta baseada na conquista Games Champion, suporte multi-clã, ciclo de finalização segura e refinamentos responsivos no ranking do Raid Weekend.

- **Clan Games Intelligence** (Funcionalidade): Os Jogos do Clã passaram a integrar a arquitetura de Event Intelligence, criando uma nova camada para acompanhamento e preservação histórica desse evento.
- **Histórico persistente dos Jogos do Clã** (Funcionalidade): Foi criada uma estrutura própria em SQLite para armazenar eventos dos Jogos do Clã e preservar individualmente os participantes associados a cada temporada.
- **Ranking individual dos Jogos do Clã** (Funcionalidade): A interface passou a apresentar a classificação dos participantes com pontuação individual e posição registrada no evento.
- **Snapshots da conquista Games Champion** (Técnico): Foi criada uma estratégia de snapshots da conquista Games Champion para permitir que futuras edições calculem a evolução individual dos jogadores a partir de uma referência capturada antes do evento.
- **Coleta automática dos participantes** (Técnico): O coletor dos Jogos do Clã processa os participantes persistidos do evento, consulta seus perfis e atualiza os snapshots individuais durante o período de acompanhamento.
- **Preservação histórica de participantes** (Técnico): Os participantes permanecem associados ao snapshot do evento mesmo quando deixam posteriormente o clã, evitando a perda do histórico individual durante a coleta.
- **Suporte multi-clã** (Técnico): A arquitetura dos Jogos do Clã foi preparada para manter eventos independentes de K.O.D. e K.O.D.rec através da mesma estrutura de persistência e coleta.
- **Lifecycle dos Jogos do Clã** (Técnico): Foi criada uma camada dedicada ao ciclo de vida do evento, separando coleta, acompanhamento, preparação da finalização e encerramento definitivo.
- **Finalização segura** (Técnico): O encerramento de um evento passou a exigir observações estáveis antes da finalização definitiva, reduzindo o risco de congelar resultados enquanto os dados ainda estão sendo atualizados.
- **Primeiro histórico de Jogos do Clã** (Funcionalidade): Os resultados de Agosto de 2026 foram preservados como primeira edição histórica dos Jogos do Clã no Command Center, incluindo reconciliação dos resultados finais disponíveis.
- **Raid Weekend otimizado para mobile** (Melhoria): O ranking do Raid Weekend foi compactado e reorganizado em dispositivos móveis, reduzindo espaços desnecessários e melhorando a leitura das posições, jogadores, ataques e Capital Gold em telas estreitas.
- **Fundação para automação das próximas edições** (Técnico): A nova arquitetura estabelece a base para que futuras edições utilizem snapshots pré-evento e acompanhamento automático, reduzindo a necessidade de reconstruções manuais após o encerramento.
- **Build de produção validado** (Técnico): A integração do Clan Games Intelligence, lifecycle, finalização e ajustes responsivos foi validada com sucesso no build de produção.

---

## v0.9.2 — Event Intelligence & Raid Weekend

Data registrada: 2026-08-26

Criação da primeira camada de Event Intelligence do Kings of Doom Command Center, com página global de Eventos, visão consolidada de Raid Weekend, métricas comparativas, histórico persistido e ranking completo dos participantes por clã.

- **Event Intelligence** (Funcionalidade): Foi criada uma nova área global de Eventos para consolidar atividades periódicas do clã fora das modalidades tradicionais de Guerra e CWL.
- **Raid Weekend global** (Funcionalidade): A página de Eventos passou a apresentar o Raid Weekend mais recente com Capital Gold, ataques, raids concluídos, distritos destruídos e quantidade de participantes.
- **Ranking de participantes** (Funcionalidade): Foi implementado um ranking dos participantes do Raid Weekend ordenado por Capital Gold saqueado, com ataques utilizados, limite total e média de loot por ataque.
- **Ranking completo** (Funcionalidade): Foi criada uma página dedicada ao ranking completo do Raid Weekend, com visualização compacta e adequada para dezenas de participantes.
- **Histórico comparativo de Raid Weekend** (Funcionalidade): Os eventos arquivados passaram a ser comparados entre si, exibindo variação de Capital Gold, ataques, raids concluídos e loot médio por ataque.
- **Raid History Service** (Técnico): Foi criada uma camada de leitura baseada exclusivamente no histórico persistido em SQLite, permitindo exibir eventos anteriores sem depender da disponibilidade atual da Clash API.
- **Navegação contextual de Eventos** (Melhoria): Eventos foi adicionado à navegação principal e ao seletor contextual de clãs, preservando o módulo ao alternar entre K.O.D. e K.O.D.rec.
- **Endpoint de diagnóstico do Raid History** (Técnico): Foi criado um endpoint interno para validar a leitura do Raid Archive e o carregamento dos participantes persistidos.

---

## v0.9.1 — Player History & Raid Archive

Data registrada: 2026-08-24

Expansão do Player Intelligence com histórico individual persistente de guerras e CWL, atualização ofensiva durante guerras em andamento, reconciliação automática de resultados, integração de battle logs reais da Liga de Troféus e criação da fundação persistente para Raid Weekends e contribuições da Capital do Clã.

- **Histórico individual de guerras** (Funcionalidade): O perfil individual passou a apresentar participações em guerras, ataques realizados, estrelas, média de estrelas, destruição média, triples, taxa de triples e distribuição dos resultados ofensivos.
- **Atualização durante guerras em andamento** (Funcionalidade): Ataques realizados durante uma guerra passam a ser incorporados ao Player Intelligence assim que são capturados pelo War Monitor, sem necessidade de aguardar o encerramento do confronto.
- **Guerras recentes no perfil** (Funcionalidade): O perfil individual passou a apresentar os confrontos mais recentes do jogador, incluindo adversário, ataques realizados, estrelas, destruição e quantidade de triples.
- **Reconciliação automática de guerras** (Técnico): Foi criada uma camada de reconciliação que utiliza o War Log oficial para atualizar guerras anteriormente persistidas como ongoing após seu encerramento.
- **War Monitor automático** (Técnico): O monitor de guerras passou a executar automaticamente em produção, mantendo snapshots, ataques e resultados históricos atualizados nos clãs monitorados.
- **Histórico individual de CWL** (Funcionalidade): Foi implementada a reconstrução histórica da participação de cada jogador nas temporadas persistidas da CWL, incluindo guerras, rodadas, ataques, estrelas, destruição e triple rate.
- **Painel de CWL no Player Intelligence** (Funcionalidade): O perfil individual recebeu um painel dedicado à CWL com temporadas participadas, guerras, ataques, estrelas, médias, distribuição de resultados e rodadas recentes.
- **Identificação contextual de adversários da CWL** (Técnico): A leitura histórica passou a determinar corretamente o adversário do jogador independentemente do lado em que o participante foi armazenado no payload da guerra.
- **Battle Log real da Liga de Troféus** (Funcionalidade): A Liga de Troféus passou a utilizar registros reais de ataques e defesas, incluindo troféus, estrelas, percentual de destruição e separação explícita entre resultados ofensivos e defensivos.
- **Nova linguagem visual da Liga de Troféus** (Melhoria): Os cards de ataques e defesas foram refinados com contornos neutros, destaque para ataques máximos e diferenciação visual de defesas totalmente comprometidas ou perfeitamente defendidas.
- **Raid Weekend Archive** (Funcionalidade): Foi criada a fundação persistente dos Raid Weekends, armazenando eventos e participações individuais dos jogadores em SQLite.
- **Raid Weekend Collector** (Técnico): Foi implementado um coletor multi-clã capaz de recuperar os Raid Weekends recentes de K.O.D. e K.O.D.rec e persistir os dados através de UPSERT.
- **Persistência individual de Raid Weekend** (Técnico): Cada participação passa a preservar playerTag, nome, ataques utilizados, limite de ataques, ataques bônus e Capital Gold saqueado.
- **Gateway privado de Raid Weekend** (Técnico): Foi criada uma rota privada para consultar Capital Raid Seasons através da VPS, mantendo o token da Clash API exclusivamente no servidor.
- **Fundação para Capital Contributions** (Técnico): O tipo de jogador passou a reconhecer clanCapitalContributions, preparando a futura coleta de snapshots para calcular quanto cada jogador investiu na Capital do Clã ao longo de cada período.

---

## v0.9.0 — Trophy League & Season Intelligence

Data registrada: 2026-08-23

Expansão do Player Intelligence com a integração da Liga de Troféus ao perfil individual, adicionando cálculo validado da contribuição para a pontuação do clã, snapshots persistidos, histórico por temporada, reconstrução de movimentações observadas, inferência experimental de estrelas e uma nova interface responsiva para acompanhamento do desempenho ranqueado.

- **Liga de Troféus no perfil individual** (Funcionalidade): O perfil individual passou a apresentar a liga atual do jogador, pontuação observada da temporada, peso-base da liga, contribuição estimada para a pontuação do clã e melhor marca histórica.
- **Contribuição individual para o Clan Score** (Funcionalidade): Foi implementado o cálculo do peso individual utilizado na composição da pontuação do clã, considerando a posição estrutural do jogador na Liga de Troféus e as regras observadas no sistema ranqueado.
- **Validação da regra Top 30 do Clan Score** (Técnico): A composição da pontuação oficial do clã foi auditada e reproduzida através da soma das 30 maiores contribuições individuais, com correspondência exata aos valores retornados pela Clash API para K.O.D. e K.O.D.rec.
- **Auditoria automática do Clan Score** (Técnico): Foi criado um mecanismo interno de auditoria capaz de comparar a pontuação calculada pelo Command Center com o clanPoints oficial retornado pela Clash API, incluindo diferença e status de correspondência.
- **Snapshots da Liga de Troféus** (Funcionalidade): Foi criada uma estrutura persistente em SQLite para registrar snapshots do estado ranqueado dos jogadores e construir progressivamente um histórico próprio da Liga de Troféus.
- **Coleta dos membros dos clãs monitorados** (Técnico): O coletor da Liga de Troféus passou a processar os membros de K.O.D. e K.O.D.rec, associando cada snapshot ao clã monitorado e preservando os dados necessários para análises posteriores.
- **Deduplicação de snapshots** (Técnico): A persistência passou a distinguir jogadores alterados de jogadores sem mudanças relevantes, evitando a criação desnecessária de snapshots idênticos durante novas coletas.
- **Histórico observado do jogador** (Funcionalidade): Foi implementada a reconstrução cronológica das movimentações do jogador a partir dos snapshots persistidos, permitindo acompanhar pontuação inicial, pontuação atual, variação observada e evolução ao longo das capturas.
- **Histórico separado por temporada** (Funcionalidade): Os snapshots passaram a ser organizados por leagueSeasonId, criando a fundação para consultar temporadas atuais e históricas individualmente no Player Intelligence.
- **Registro da temporada** (Funcionalidade): Foi criada uma nova área visual no perfil para apresentar os movimentos reconstruídos da temporada através das categorias Observados, Ataques e Defesas.
- **Classificação de movimentos observados** (Técnico): Foi criada uma camada de interpretação para classificar variações entre snapshots sem transformar inferências em dados confirmados, distinguindo movimentos possíveis, períodos sem alteração e intervalos agregados.
- **Tratamento de movimentos agregados** (Técnico): Variações incompatíveis com o limite de uma única batalha passaram a ser identificadas como movimentos agregados, preservando a integridade da análise quando múltiplos eventos ocorrerem entre duas capturas.
- **Inferência experimental de estrelas** (Funcionalidade): Foi implementada uma regra empírica inicial para estimar estrelas a partir dos pontos observados em uma batalha, incluindo suporte a resultados de zero estrela e mantendo a classificação explicitamente sujeita a refinamentos com novos dados reais.
- **Fundação para interpretação defensiva** (Técnico): A lógica de batalha passou a considerar a relação entre os pontos preservados pelo defensor e os pontos obtidos pelo atacante, preparando a reconstrução visual futura dos resultados defensivos.
- **Interface compacta do registro da temporada** (Melhoria): Os resultados observados passaram a utilizar cards menores e uma grade de alta densidade, permitindo acomodar vários movimentos simultaneamente e reduzindo a necessidade de rolagem vertical.
- **Navegação entre Observados, Ataques e Defesas** (Melhoria): O registro da temporada recebeu navegação dedicada entre movimentos observados, ataques e defesas, preparando a interface para temporadas com grandes quantidades de batalhas.
- **Centralização dos indicadores da temporada** (Melhoria): Os indicadores de Ataques, Defesas e Observados foram reorganizados e centralizados para melhorar equilíbrio visual e leitura em dispositivos móveis.
- **Navegação responsiva do Arsenal** (Melhoria): O menu de categorias do Arsenal deixou de utilizar rolagem horizontal no mobile e passou a organizar Heróis, Equipamentos, Tropas, Feitiços, Cerco e Pets em uma grade centralizada de duas linhas.
- **Densidade visual do perfil** (Melhoria): O painel ranqueado e seus elementos internos foram compactados para reduzir espaços vazios, melhorar a utilização da área disponível e evitar crescimento excessivo da página conforme o histórico da temporada aumentar.
- **Investigação do battle log da Ranked League** (Técnico): Foram investigadas rotas potenciais da Clash API para obtenção do histórico individual de batalhas da Liga de Troféus. Como nenhum endpoint público válido foi identificado, o Command Center passou a utilizar snapshots próprios como fundação para reconstrução histórica.
- **Build de produção validado** (Técnico): A integração da Liga de Troféus, histórico de temporadas, inferências e ajustes responsivos do perfil foi validada com sucesso no build de produção do Next.js 16.2.11 utilizando Turbopack.

---

## v0.8.9 — Player Army & Pets

Data registrada: 2026-08-19

Expansão do perfil individual do jogador com a integração completa do Exército da Vila Principal, adicionando tropas, feitiços, Máquinas de Cerco e Pets com assets locais, níveis atuais, identificação visual de nível máximo e experiência responsiva.

- **Tropas da Vila Principal** (Funcionalidade): O perfil individual passou a apresentar as tropas da Vila Principal retornadas pela Player API, com seus níveis atuais e assets visuais próprios.
- **Feitiços** (Funcionalidade): Foi adicionada uma seção dedicada aos feitiços da Vila Principal, apresentando níveis atuais e representação visual individual de cada feitiço.
- **Máquinas de Cerco** (Funcionalidade): O perfil passou a exibir as Máquinas de Cerco desbloqueadas pelo jogador, separadas das tropas normais e apresentadas em uma seção própria.
- **Pets** (Funcionalidade): Foi criada uma seção dedicada aos Pets do jogador, exibindo os níveis atuais dos 12 Pets retornados pela Player API.
- **Assets visuais do Exército** (Funcionalidade): Foram adicionados catálogos locais para tropas, feitiços, Máquinas de Cerco e Pets, utilizando assets obtidos e organizados a partir do Fan Kit oficial.
- **Indicador visual de nível máximo** (Melhoria): Tropas, feitiços, Máquinas de Cerco e Pets passaram a utilizar o mesmo padrão visual do perfil, destacando o nível máximo através do contorno aplicado diretamente ao número.
- **Identidade visual por categoria** (Melhoria): As novas seções receberam tratamentos visuais próprios, preservando uma linguagem consistente entre Exército, Equipamentos e Heróis.
- **Experiência responsiva do Exército** (Melhoria): As grades de tropas, feitiços, Máquinas de Cerco e Pets foram adaptadas para desktop e dispositivos móveis, mantendo densidade, legibilidade e áreas adequadas para toque.
- **Separação das categorias da Player API** (Técnico): Foi implementada uma separação explícita dos dados retornados em player.troops para distinguir tropas normais, Máquinas de Cerco, Pets, supertropas e unidades de outras vilas.
- **Exportadores de assets do Fan Kit** (Técnico): Foram criadas ferramentas internas para localizar, selecionar e exportar assets de tropas, feitiços, Máquinas de Cerco e Pets para a biblioteca pública do projeto.
- **Catálogo centralizado do Exército** (Técnico): Os novos assets passaram a ser centralizados em config/assets.ts, permitindo que os componentes visuais utilizem um mapeamento único entre os nomes da Clash API e os arquivos locais.
- **Componentes reutilizáveis do perfil** (Técnico): Foram criados componentes dedicados para Tropas, Feitiços, Máquinas de Cerco e Pets, mantendo a mesma arquitetura visual e comportamental das demais áreas do perfil.
- **Fallback seguro de assets** (Técnico): A interface permanece funcional mesmo quando um asset visual ainda não estiver disponível ou precisar de revisão, impedindo que novos conteúdos retornados pela API quebrem o perfil.
- **Fundação visual do Exército concluída** (Melhoria): O perfil individual passou a oferecer uma visão ampla do estado atual do exército do jogador, preparando a próxima etapa do Player Intelligence.
- **Build de produção validado** (Técnico): A integração das novas categorias do perfil foi validada com sucesso no build de produção do Next.js 16.2.11 utilizando Turbopack.

---

## v0.8.8 — Player Profiles & Hero Equipment

Data registrada: 2026-08-18

Início dos perfis individuais de jogadores e da fundação visual do Player Intelligence, com navegação a partir do módulo de Membros, dados reais da Player API, heróis e catálogo completo de equipamentos com assets locais, níveis, raridades e experiência responsiva.

- **Perfil individual do jogador** (Funcionalidade): Cada membro passou a possuir uma página individual acessível diretamente pelo módulo de Membros através de uma rota dinâmica baseada no clã e na tag do jogador.
- **Dados individuais da Player API** (Funcionalidade): O perfil passou a utilizar os dados reais do jogador para apresentar informações como Centro de Vila, experiência, troféus, liga, doações e estrelas de guerra.
- **Heróis do jogador** (Funcionalidade): Criação de uma área visual dedicada aos heróis desbloqueados, apresentando seus níveis atuais e assets próprios.
- **Equipamentos de Herói** (Funcionalidade): O perfil passou a apresentar os equipamentos de herói desbloqueados pelo jogador e seus respectivos níveis atuais.
- **Assets oficiais dos equipamentos** (Funcionalidade): Foi criado um catálogo local de imagens dos equipamentos utilizando assets obtidos do Fan Kit oficial e organizados para reutilização pela aplicação.
- **Raridade dos equipamentos** (Melhoria): Os cards passaram a diferenciar visualmente equipamentos comuns e épicos através de fundos, bordas e tonalidades específicas para cada raridade.
- **Indicador visual de nível máximo** (Melhoria): A antiga indicação textual de MAX foi substituída por um contorno visual aplicado diretamente ao nível numérico do equipamento, reduzindo ruído e aproximando a interface da linguagem visual do jogo.
- **Experiência responsiva dos equipamentos** (Melhoria): A grade de equipamentos foi adaptada para desktop e dispositivos móveis, mantendo densidade de informação, legibilidade e identificação rápida dos níveis.
- **Asset da Lança-Foguetes** (Correção): O asset incorreto da Lança-Foguetes foi substituído pela representação visual correspondente ao equipamento utilizado no jogo.
- **Baralho Vingativo** (Funcionalidade): O novo equipamento Baralho Vingativo foi integrado ao catálogo visual e passou a ser apresentado corretamente quando retornado pela Player API.
- **Catálogo centralizado de equipamentos** (Técnico): Foi criada uma camada de mapeamento entre os nomes retornados pela Clash API e os assets locais utilizados pela interface.
- **Fallback de assets** (Técnico): Equipamentos sem imagem correspondente permanecem renderizáveis através de um fallback seguro, evitando quebra da página quando novos equipamentos forem adicionados pela API.
- **Fundação do Player Intelligence** (Técnico): A arquitetura do perfil individual foi preparada para receber tropas, feitiços, máquinas de cerco, pets, conquistas e posteriormente o histórico persistido de guerras e CWL.
- **Build de produção validado** (Técnico): A nova estrutura dos perfis, heróis, assets e equipamentos foi validada com sucesso no build de produção do Next.js 16.2.11 utilizando Turbopack.

---

## v0.8.7 — Members Module & Development Gateway

Data registrada: 2026-08-16

Criação do módulo dedicado de Membros e conclusão do gateway privado de desenvolvimento, permitindo navegar entre os clãs preservando o contexto e utilizar dados reais da Clash API no ambiente local sem depender do IP residencial.

- **Página dedicada de Membros** (Funcionalidade): A lista completa de jogadores deixou de ocupar o Dashboard principal e passou a possuir um módulo próprio para cada clã.
- **Membros por clã** (Funcionalidade): Criação das rotas dedicadas /members/kod e /members/kod-rec, permitindo consultar independentemente a formação atual de cada clã.
- **Dashboard mais enxuto** (Melhoria): A listagem completa de membros foi removida da página principal, reduzindo o comprimento do painel e preparando espaço para futuros resumos e indicadores estratégicos.
- **Service reutilizável de membros** (Técnico): Criação de uma camada dedicada para enriquecer os membros do clã com dados individuais da Player API, mantendo falhas isoladas por jogador.
- **Gateway privado para dados de clã** (Técnico): O ambiente local passou a consultar os dados dos clãs através da VPS, impedindo que alterações no IP residencial interrompam o desenvolvimento.
- **Gateway privado para jogadores** (Técnico): As consultas individuais da Player API em desenvolvimento passaram a ser encaminhadas pela VPS utilizando autenticação privada.
- **Gateway unificado de desenvolvimento** (Técnico): Clãs, jogadores, guerra atual e histórico de guerras agora utilizam a VPS como ponto autorizado de acesso à Clash API durante o desenvolvimento local.
- **Configuração explícita de ambiente** (Técnico): A decisão de utilizar o gateway deixou de depender de NODE_ENV e passou a utilizar KOD_USE_DEV_PROXY, permitindo que builds locais também utilizem corretamente a infraestrutura da VPS.
- **Navegação contextual entre clãs** (Melhoria): O seletor de clãs passou a preservar o módulo atual ao alternar entre K.O.D. e K.O.D.rec em Painel, Guerra, CWL e Membros.
- **Interface dedicada de formação** (Melhoria): A página de Membros recebeu cabeçalho próprio, identificação da formação atual e contagem de jogadores sem repetir títulos desnecessariamente.
- **Fundação para perfis individuais** (Melhoria): A nova arquitetura prepara o módulo para futuras páginas individuais de jogadores, histórico de desempenho, guerras, CWL, Raids e Jogos do Clã.

---

## v0.8.6 — War Historical Archive & Navigation

Data registrada: 2026-08-15

Introdução da infraestrutura persistente para histórico de guerras normais, com arquivamento automático de K.O.D. e K.O.D.rec, histórico compacto e navegação para o detalhamento completo de confrontos encerrados.

- **Histórico persistente de guerras** (Funcionalidade): Criação da infraestrutura SQLite para preservar guerras normais, participantes e ataques, permitindo análises históricas independentes da disponibilidade posterior da API oficial.
- **Arquivamento multi-clã** (Funcionalidade): Implementação do arquivamento das guerras normais de K.O.D. e K.O.D.rec através da mesma rotina administrativa, mantendo históricos independentes para cada clã.
- **Captura automática a cada 5 minutos** (Técnico): Configuração do servidor para atualizar automaticamente o histórico das guerras normais a cada cinco minutos, preservando a evolução dos confrontos em andamento.
- **Persistência idempotente** (Técnico): Criação de uma warKey determinística para identificar cada confronto e utilização de UPSERT para impedir duplicações entre snapshots sucessivos.
- **Persistência de membros e ataques** (Funcionalidade): Registro histórico dos participantes, atacante, defensor, Centros de Vila, estrelas, destruição, ordem e duração dos ataques realizados.
- **Guerras recentes** (Funcionalidade): Nova visualização compacta do histórico na Sala de Guerra, exibindo somente confrontos encerrados e diferenciando visualmente vitórias, derrotas e empates.
- **Detalhamento completo da guerra** (Funcionalidade): Criação de uma rota dedicada para abrir guerras arquivadas e consultar o confronto completo sem depender da disponibilidade atual da Clash API.
- **Mapa histórico da guerra** (Funcionalidade): Reutilização do mapa comparativo da Sala de Guerra para reconstruir posições, participantes e resultados defensivos a partir do snapshot histórico.
- **Navegação progressiva** (Melhoria): Reorganização da experiência com resumo primeiro e detalhamento sob demanda, reduzindo a quantidade de conteúdo exibido simultaneamente.
- **Subnavegação interna** (Melhoria): Criação de navegação interna entre Resumo, Mapa e Ataques não utilizados na página histórica, evitando páginas excessivamente longas.
- **Experiência responsiva** (Melhoria): Histórico e páginas de detalhamento adaptados para desktop e dispositivos móveis, com botões adequados para toque e conteúdo pesado exibido somente quando solicitado.
- **Base para War Intelligence** (Técnico): Separação dos dados históricos em estruturas próprias para guerras, membros e ataques, criando a base para métricas individuais, rankings e inteligência estratégica nas próximas versões.

---

## v0.8.5 — CWL Season Pass Ceremony

Data registrada: 2026-08-12

Conclusão do fluxo completo do Passe de Temporada da CWL, consolidando persistência em SQLite, orquestração server-side, congelamento transacional dos elegíveis, sorteio oficial protegido, API pública segura e a cerimônia cinematográfica integrada ao vencedor persistido.

- **Cerimônia cinematográfica do Passe** (Funcionalidade): Foi concluída a experiência visual oficial do sorteio do Passe de Temporada, transformando a revelação do vencedor em uma sequência animada integrada ao evento real da CWL.
- **Contagem regressiva 3–2–1** (Funcionalidade): A cerimônia recebeu uma abertura sincronizada com contagem regressiva antes do início da sequência de seleção dos participantes.
- **Rotação dos participantes** (Funcionalidade): Os jogadores elegíveis passam por uma sequência visual de rotação com desaceleração progressiva até o travamento no vencedor oficial.
- **Lock do vencedor oficial** (Funcionalidade): A animação finaliza obrigatoriamente no jogador previamente sorteado e persistido pelo servidor, eliminando qualquer possibilidade de o frontend determinar ou alterar o resultado.
- **Entrega visual do Passe** (Funcionalidade): O Passe de Temporada foi incorporado à cerimônia com entrada animada, destaque luminoso e transição contínua para o jogador vencedor.
- **Impacto e celebração** (Funcionalidade): A revelação recebeu efeitos de impacto, halo, partículas e iluminação para reforçar visualmente o momento oficial da premiação.
- **Resultado integrado à cerimônia** (Funcionalidade): A sequência cinematográfica passa naturalmente para o estado final do evento, apresentando o vencedor oficial e suas métricas de desempenho na CWL.
- **Cerimônia responsiva** (Melhoria): A experiência foi adaptada para desktop e dispositivos móveis, incluindo telas estreitas próximas de 320 pixels, preservando legibilidade e composição visual.
- **Nome do jogador adaptativo** (Melhoria): O nome exibido durante a cerimônia recebeu dimensionamento e tratamento responsivos para acomodar jogadores com nomes de diferentes comprimentos sem quebrar o layout.
- **Transições contínuas** (Melhoria): As etapas anteriormente isoladas foram refinadas para formar uma única experiência de revelação, reduzindo cortes visuais entre seleção, entrega, impacto e resultado.
- **Fundação persistente da CWL com SQLite** (Técnico): A infraestrutura do evento da CWL passou a contar com banco SQLite nativo no backend, criando uma base persistente para manter o estado do Passe de Temporada independentemente do ciclo de renderização do frontend.
- **Configuração central do banco de dados** (Técnico): Foi criada uma instância centralizada do SQLite com configurações de integridade e concorrência, incluindo foreign keys e journal mode WAL para dar suporte seguro às operações persistentes do evento.
- **Persistência do ciclo do Passe da CWL** (Técnico): O banco passou a armazenar o evento por temporada e clã, incluindo status, horário oficial do sorteio, horário de revelação, vencedor, momento do sorteio e momento da revelação.
- **Persistência dos jogadores elegíveis** (Técnico): A fotografia definitiva dos participantes elegíveis passou a ser gravada no SQLite com tag, nome, guerras disputadas, ataques utilizados e disponíveis, estrelas e destruição.
- **Congelamento transacional dos participantes** (Técnico): A substituição da lista de elegíveis é executada dentro de uma transação, garantindo que a fotografia oficial do sorteio seja persistida integralmente ou revertida em caso de falha.
- **Repository dedicado ao Passe** (Técnico): A camada season-pass.repository.ts centraliza criação e consulta de eventos, leitura e congelamento de elegíveis, gravação do vencedor e confirmação da revelação.
- **Orquestração server-side do evento** (Técnico): O season-pass.service.ts passou a controlar o ciclo tracking, scheduled, revealing e revealed, utilizando os dados da CWL para calcular elegibilidade, preparar o evento e liberar o resultado no momento correto.
- **Sorteio criptograficamente seguro no servidor** (Técnico): A escolha oficial do vencedor utiliza randomInt de node:crypto exclusivamente no backend, removendo a responsabilidade de sorteio do navegador.
- **Proteção atômica contra sorteio duplicado** (Técnico): A gravação do vencedor só é aceita enquanto o evento permanece com status scheduled; após a primeira atualização, novas tentativas não conseguem substituir o resultado persistido.
- **Separação entre sorteio e revelação** (Técnico): O backend mantém drawnAt e revealAt como momentos distintos, permitindo sortear e persistir o vencedor antes da apresentação pública sem expor antecipadamente sua identidade.
- **API pública protegida do Passe** (Técnico): A rota /api/season-pass consulta o estado da CWL e devolve ao frontend somente o contrato público do evento, sem revelar o vencedor antes do horário autorizado.
- **Sincronização automática do estado público** (Técnico): O frontend consulta periodicamente a API do Passe para acompanhar as transições do evento sem recarregamento manual, mantendo diferentes navegadores alinhados ao estado persistido no servidor.
- **Integração com o vencedor persistido** (Técnico): O CwlSeasonPassCeremony foi conectado ao estado oficial do evento, consumindo exclusivamente o vencedor autorizado pelo backend no momento de revelação.
- **Remoção do sorteio client-side** (Técnico): A lógica de escolha aleatória no navegador foi removida; o frontend deixou de utilizar Math.random() para definir o vencedor e passou a atuar somente como camada de apresentação.
- **Substituição da simulação do Passe** (Técnico): A antiga experiência CwlSeasonPassSimulation foi retirada do fluxo principal e substituída pela cerimônia conectada ao evento real.
- **Conflito de declaração do vencedor** (Correção): Foi corrigida a declaração duplicada de winner no componente da cerimônia, eliminando o erro de compilação identificado pelo Turbopack.
- **Build de produção validado** (Técnico): A integração final da cerimônia foi validada com sucesso no build de produção do Next.js 16.2.11 utilizando Turbopack.

---

## v0.8.4 — CWL Historical Archive & Infrastructure

Data registrada: 2026-08-11

Construção da infraestrutura histórica da CWL, com persistência completa das temporadas em SQLite, auditoria de integridade, backup consistente e preparação da base de dados para futuras análises de desempenho e inteligência estratégica.

- **Arquivo histórico da CWL** (Funcionalidade): Criação da estrutura histórica em SQLite para preservar temporadas completas da Clash War League independentemente da disponibilidade futura dos dados na API oficial.
- **Persistência completa das temporadas** (Funcionalidade): Arquivamento independente por temporada dos oito clãs participantes, sete rodadas, guerras do grupo, participações individuais e ataques realizados.
- **Persistência detalhada dos ataques** (Técnico): Registro de atacante, defensor, Centro de Vila de ambos os jogadores, estrelas, percentual de destruição e ordem de cada ataque realizado durante a CWL.
- **Atualização idempotente** (Técnico): Implementação de UPSERT para permitir snapshots incrementais e atualização segura de temporadas e guerras já conhecidas sem duplicação de registros.
- **Endpoint administrativo de arquivamento** (Funcionalidade): Criação de endpoint administrativo para execução manual do processo de atualização do arquivo histórico da CWL.
- **Auditoria automática de integridade** (Técnico): Validação da estrutura das temporadas arquivadas, incluindo participantes, atacante, defensor, Centros de Vila, ordem dos ataques e consistência dos dados preservados.
- **Métricas históricas iniciais** (Funcionalidade): Implementação da distribuição de ataques por 0, 1, 2 e 3 estrelas, cálculo da taxa de triplas do clã monitorado e identificação de jogadores que deixaram ataques.
- **Backup consistente do SQLite** (Técnico): Criação de backup físico compatível com WAL mode, validação por PRAGMA integrity_check e reabertura isolada do banco de backup para confirmação da integridade dos dados.
- **Primeiro snapshot histórico protegido** (Técnico): Preservação da CWL de Agosto de 2026 como primeiro conjunto histórico da plataforma, criando a base para análises futuras entre temporadas.
- **Infraestrutura de produção com PM2** (Técnico): Configuração do PM2 para gerenciamento do processo, persistência com pm2 save, inicialização automática via systemd e recuperação da aplicação com pm2 resurrect.
- **Base para inteligência histórica** (Melhoria): Estruturação dos dados necessários para futuras análises individuais, comparativos entre temporadas, índices de consistência, rankings e modelos de inteligência estratégica.

---

## v0.8.3 — CWL Season Pass Event

Data registrada: 2026-08-08

A experiência da Clash War League foi ampliada com uma visão consolidada da temporada e a fundação completa do evento automático do Passe de Temporada, incluindo elegibilidade dinâmica, persistência em SQLite, agendamento do sorteio, proteção do vencedor e uma interface preparada para acompanhar todo o evento em tempo real.

- **Classificação geral da temporada** (Funcionalidade): O ranking da CWL passou a consolidar automaticamente o desempenho dos clãs ao longo das rodadas, considerando estrelas conquistadas, bônus oficiais por vitória e destruição acumulada.
- **Zonas de promoção e rebaixamento** (Funcionalidade): A classificação passou a identificar visualmente os clãs posicionados nas zonas de promoção, permanência e rebaixamento de acordo com a liga atual.
- **Visão geral das rodadas** (Funcionalidade): Foi adicionada uma visão consolidada da temporada mostrando os confrontos de cada rodada e suas respectivas pontuações sem substituir a navegação detalhada já existente.
- **Resultado visual dos confrontos** (Funcionalidade): As pontuações das rodadas passaram a utilizar indicadores visuais para diferenciar vitória, derrota, empate, guerra em andamento e preparação.
- **Elegibilidade automática ao Passe** (Funcionalidade): Foi implementada a regra de elegibilidade do Passe de Temporada, exigindo participação mínima em três guerras, utilização de todos os ataques disponíveis e desempenho perfeito de três estrelas e 100% de destruição em cada participação válida.
- **Evento automático do Passe de Temporada** (Funcionalidade): Foi criada a máquina de estados do evento com acompanhamento da elegibilidade durante a CWL, agendamento após o encerramento, fase de revelação e publicação permanente do vencedor.
- **Sorteio agendado em horário oficial** (Funcionalidade): Após o encerramento da CWL, o evento é preparado automaticamente para o meio-dia do dia seguinte utilizando o fuso horário oficial de Brasília.
- **Lista definitiva de participantes** (Funcionalidade): Ao término da temporada, os jogadores elegíveis são congelados em uma fotografia persistente, impedindo que alterações posteriores nos dados da Clash API modifiquem os participantes do sorteio.
- **Sorteio único e persistente** (Funcionalidade): O vencedor passa a ser selecionado exclusivamente no servidor e armazenado de forma persistente, com proteção contra múltiplos sorteios ou substituição acidental do resultado.
- **API pública do evento** (Funcionalidade): Foi criada uma rota interna dedicada ao Passe de Temporada para fornecer ao frontend somente o estado público do evento, mantendo o vencedor oculto até o momento oficial da revelação.
- **Interface do evento do Passe** (Funcionalidade): Foi criado o CwlSeasonPassEvent com suporte aos estados tracking, scheduled, revealing e revealed, preparando a experiência completa desde a classificação dos participantes até a apresentação do vencedor.
- **Contagem regressiva do sorteio** (Funcionalidade): A interface foi preparada para apresentar uma contagem regressiva sincronizada com o horário oficial do evento e atualizar automaticamente seu estado sem exigir recarregamento manual.
- **Responsividade da CWL** (Melhoria): A classificação e a visão das rodadas receberam novos ajustes para melhorar alinhamento, legibilidade e aproveitamento de espaço em dispositivos móveis.
- **Simplificação das zonas da liga** (Melhoria): As setas de promoção e rebaixamento foram removidas após a adoção das cores das zonas como indicador principal, reduzindo ruído visual especialmente no mobile.
- **Organização da página da CWL** (Melhoria): A composição da página foi revisada para eliminar renderizações duplicadas e manter ranking, progresso da temporada, evento do Passe e confrontos organizados em uma única experiência.
- **Persistência com SQLite nativo** (Técnico): Foi adicionada uma camada persistente utilizando node:sqlite no Node.js 24 para armazenar eventos do Passe, participantes elegíveis e vencedores oficiais.
- **Repository do Passe de Temporada** (Técnico): Foi criada uma camada dedicada de repository para centralizar consultas, criação de eventos, congelamento de participantes, persistência do vencedor e controle da revelação.
- **Service do ciclo do evento** (Técnico): Foi implementado um serviço responsável por orquestrar o ciclo completo do Passe, incluindo encerramento da CWL, agendamento, sorteio, persistência e liberação segura do resultado.
- **Proteção contra revelação antecipada** (Técnico): O backend passou a controlar separadamente os momentos de sorteio e revelação, impedindo que o vencedor seja enviado ao frontend antes do horário autorizado.

---

## v0.8.2 — CWL Intelligence

Data registrada: 2026-08-07

A Clash War League evoluiu para um verdadeiro painel estratégico, permitindo navegar entre rodadas, consultar automaticamente qualquer confronto disponível e analisar matematicamente as possibilidades de vitória, empate ou derrota de cada guerra da temporada.

- **Seleção dinâmica de rodadas** (Funcionalidade): As sete rodadas da temporada passaram a ser navegáveis diretamente pela interface, permitindo alternar entre os confrontos sem recarregar a página.
- **Consulta automática das guerras** (Funcionalidade): Os confrontos da rodada selecionada são consultados automaticamente através da Clash API, exibindo apenas as guerras disponíveis naquele momento.
- **Identificação automática do adversário** (Funcionalidade): Os cards das rodadas passaram a identificar automaticamente o adversário do clã selecionado sempre que o confronto estiver disponível.
- **Destaque do confronto selecionado** (Funcionalidade): A rodada atualmente selecionada recebe destaque visual e atualiza instantaneamente todos os confrontos exibidos na página.
- **Análise matemática dos confrontos** (Funcionalidade): Foi implementado um mecanismo capaz de interpretar o estado atual da guerra e calcular automaticamente as possibilidades matemáticas de vitória, empate ou derrota.
- **Indicadores inteligentes de cenário** (Funcionalidade): Cada confronto passou a exibir automaticamente quando um clã está na frente, ainda possui chances matemáticas de vencer, ou quando a derrota já está matematicamente confirmada.
- **Projeção de estrelas restantes** (Funcionalidade): Os confrontos agora calculam automaticamente a quantidade máxima de estrelas ainda alcançáveis e o mínimo necessário para evitar uma derrota.
- **Interface das rodadas** (Melhoria): Os cards das rodadas foram redesenhados para apresentar adversário, estado atual do confronto e indicadores estratégicos de forma mais clara e intuitiva.
- **Experiência desktop e mobile** (Melhoria): Diversos ajustes visuais foram realizados para melhorar a navegação, organização das informações e responsividade da página da Clash War League.
- **Engine de inteligência da CWL** (Técnico): Foi criada a primeira engine de análise estratégica do Kings of Doom Command Center, preparando a arquitetura para futuras funcionalidades como classificação em tempo real, simulações de temporada, previsões de colocação e estatísticas avançadas.

---

## v0.8.1 — CWL War Room

Data registrada: 2026-08-05

Introdução da Sala de Guerra da Clash War League, adicionando páginas individuais para cada confronto, acompanhamento ofensivo, informações detalhadas dos ataques e estrutura preparada para inteligência avançada da temporada.

- **Sala de Guerra da CWL** (Funcionalidade): Cada confronto da Clash War League passou a possuir uma página exclusiva para acompanhamento detalhado da batalha.
- **Navegação para os confrontos** (Funcionalidade): Os confrontos da CWL agora permitem acessar diretamente a Sala de Guerra através do botão 'Ver Guerra'.
- **Resumo do confronto** (Funcionalidade): A Sala de Guerra apresenta placar atualizado, estrelas, destruição, quantidade de ataques realizados e estado atual da batalha.
- **Acompanhamento ofensivo** (Funcionalidade): Foi implementado um painel que separa automaticamente jogadores que já realizaram seus ataques daqueles que ainda permanecem pendentes.
- **Informações do atacante** (Funcionalidade): Cada ataque realizado passou a exibir posição no mapa, nome do jogador, Centro de Vila, estrelas conquistadas e porcentagem de destruição.
- **Informações do alvo atacado** (Funcionalidade): Os ataques agora identificam automaticamente a base adversária atingida, exibindo posição no mapa, nome do defensor e seu respectivo Centro de Vila.
- **Alternância entre os clãs da guerra** (Funcionalidade): A Sala de Guerra permite alternar entre os dois participantes do confronto para acompanhar ofensivamente qualquer um dos lados.
- **Preparação para múltiplos confrontos** (Melhoria): A arquitetura da Sala de Guerra foi expandida para suportar futuramente qualquer confronto da temporada, independentemente do clã selecionado.
- **Componentes reutilizáveis** (Melhoria): A estrutura dos componentes da Sala de Guerra foi reorganizada para facilitar futuras expansões da inteligência da CWL.
- **Base para inteligência avançada** (Técnico): A nova arquitetura prepara o portal para histórico das rodadas, estatísticas ofensivas, timeline dos ataques, mapas completos e futuras análises avançadas da Clash War League.

---

## v0.8.0 — CWL Intelligence Foundation

Data registrada: 2026-08-02

Primeira estrutura do CWL Command Center, introduzindo temporadas, escalações, rodadas, confrontos, suporte multi-clã e arquitetura preparada para classificação em tempo real.

- **Página completa da Clash War League** (Funcionalidade): O portal agora possui uma área exclusiva para acompanhar toda a temporada da Liga de Guerras de Clãs.
- **Suporte multi-clã** (Funcionalidade): A CWL passou a acompanhar automaticamente K.O.D. e K.O.D.rec, respeitando o clã selecionado na navegação.
- **Calendário das rodadas** (Funcionalidade): Todas as sete rodadas da temporada são exibidas com seus confrontos e status atual.
- **Distribuição dos Centros de Vila** (Funcionalidade): Cada clã participante apresenta a composição completa dos Centros de Vila inscritos na temporada.
- **Placar em tempo real** (Funcionalidade): Os confrontos exibem estrelas, destruição, ataques realizados e atualização automática conforme a Clash API.
- **Leitura inteligente dos confrontos** (Melhoria): Os cards identificam automaticamente guerras em preparação, aguardando primeiros ataques, batalhas em andamento e resultados parciais.
- **Destaque do clã selecionado** (Melhoria): O confronto do clã atualmente selecionado recebe identidade visual exclusiva e maior destaque para facilitar o acompanhamento.
- **Compatibilidade total com o seletor de clãs** (Melhoria): A troca entre K.O.D. e K.O.D.rec agora funciona em toda a área da CWL mantendo o contexto da navegação.
- **CWL Command Center** (Funcionalidade): O portal passou a possuir uma área dedicada para acompanhamento da Liga de Guerras de Clãs.
- **Integração com a Clash War League** (Funcionalidade): O sistema consulta automaticamente o grupo atual da CWL através da API oficial do Clash of Clans.
- **Visão geral da temporada** (Funcionalidade): A página apresenta temporada, estado da liga, quantidade de clãs participantes, rodadas disponíveis e guerras já criadas.
- **Escalações da CWL** (Funcionalidade): Cada clã participante passou a exibir sua composição completa de Centros de Vila e quantidade de jogadores inscritos.
- **Calendário da temporada** (Funcionalidade): As sete rodadas da CWL passaram a ser apresentadas juntamente com os confrontos disponíveis da rodada atual.
- **Confrontos da liga** (Funcionalidade): Cada confronto apresenta escudos, participantes, estado da guerra, estrelas, destruição e informações da batalha.
- **Suporte multi-clã** (Funcionalidade): A CWL agora suporta independentemente os clãs K.O.D. e K.O.D.rec através de rotas próprias.
- **Navegação contextual** (Melhoria): A troca de clã preserva automaticamente o módulo atual (Painel, Guerra ou CWL), proporcionando uma navegação consistente em todo o portal.
- **Estado para períodos sem CWL** (Funcionalidade): Quando o clã não participa de uma temporada ativa, a página apresenta uma experiência visual dedicada e prepara o espaço para o futuro histórico de temporadas.
- **Arquitetura reutilizável** (Técnico): A estrutura da Sala de Guerra foi preparada para ser reutilizada futuramente nas guerras individuais da Clash War League.

---

## v0.7.0 — War Intelligence

Data registrada: 2026-08-01

A Sala de Guerra agora apresenta inteligência individual dos participantes, histórico expansível de ataques, métricas ofensivas e defensivas e uma experiência visual aprimorada.

- **Indicadores ofensivos por jogador** (Funcionalidade): Cada participante agora apresenta ataques utilizados, ataques restantes, estrelas conquistadas e destruição acumulada.
- **Indicadores defensivos individuais** (Funcionalidade): Os cards passaram a exibir a quantidade de ataques recebidos e o melhor resultado obtido contra cada base.
- **Histórico de ataques realizados** (Funcionalidade): Cada jogador possui uma área expansível com todos os ataques executados durante a guerra.
- **Histórico de ataques recebidos** (Funcionalidade): As bases agora apresentam todos os ataques recebidos, permitindo identificar rapidamente quem atacou cada jogador.
- **Identificação completa dos confrontos** (Funcionalidade): O histórico apresenta atacante, alvo, posição no mapa, estrelas, destruição e duração de cada ataque.
- **Detalhes expansíveis** (Melhoria): O histórico individual permanece oculto até que o usuário selecione Ver detalhes, preservando a leitura compacta do mapa.
- **Duração em minutos e segundos** (Melhoria): Os tempos dos ataques agora são apresentados em um formato legível, eliminando a necessidade de conversão manual.
- **Posições padronizadas** (Melhoria): As posições do mapa passaram a utilizar dois dígitos, como #01, #02 e #10, mantendo o alinhamento visual.
- **Cores por perspectiva** (Melhoria): Os resultados defensivos agora utilizam cores diferentes conforme representem um resultado positivo ou negativo para o clã selecionado.
- **Experiência mobile da guerra** (Melhoria): O layout mobile passou a exibir os nomes reais dos clãs, posições compactas e informações individuais organizadas.
- **Footer global** (Funcionalidade): Todas as páginas localizadas receberam um rodapé com identidade do projeto, versão atual e links de navegação.
- **Navegação entre Releases e Roadmap** (Melhoria): O rodapé permite acessar diretamente o histórico de versões e a seção pública do roadmap.
- **Hero com identidade K.O.D.** (Melhoria): O escudo genérico foi substituído pelo logotipo oficial do K.O.D., reforçando a identidade visual do portal.
- **Animação do logotipo** (Melhoria): O Hero recebeu iluminação dourada, flutuação suave e efeitos visuais compatíveis com desktop e dispositivos móveis.
- **Componente de histórico especializado** (Técnico): O histórico de ataques foi isolado em um componente próprio, permitindo evolução independente e reutilização futura.
- **Estado interativo nos cards da guerra** (Técnico): Os participantes passaram a controlar individualmente a abertura e o fechamento de seus detalhes.
- **Resumo compacto do melhor ataque recebido** (Melhoria): O componente passou a apresentar estrelas, destruição e duração em uma única linha, reduzindo espaço e melhorando a leitura em dispositivos móveis.
- **Layout responsivo da Sala de Guerra** (Melhoria): Os componentes da guerra receberam ajustes específicos para desktop e dispositivos móveis, preservando a experiência visual em ambos os ambientes.
- **Botão de detalhes otimizado** (Melhoria): Na versão mobile, o botão de detalhes foi reposicionado ao lado do resultado do melhor ataque recebido, reduzindo a altura dos cards sem alterar o layout do desktop.
- **Hero redesenhado** (Melhoria): O Hero principal passou a utilizar o logotipo oficial do K.O.D. em destaque, com maior escala, reforçando a identidade visual da plataforma.
- **Efeitos visuais do Hero** (Melhoria): Foram adicionados efeitos de iluminação, flutuação e destaque visual ao logotipo principal, proporcionando uma experiência mais moderna tanto em computadores quanto em dispositivos móveis.

---

## v0.6.0 — War Intelligence Foundation

Data registrada: 2026-08-01

Evolução da Sala de Guerra com acompanhamento individual dos participantes, mapa comparativo entre os clãs e navegação dinâmica por clã.

- **Mapa comparativo da guerra** (Funcionalidade): As bases do clã selecionado e do adversário agora são apresentadas lado a lado, organizadas pela posição ocupada no mapa.
- **Ataques pendentes** (Funcionalidade): Criada uma seção que identifica jogadores com nenhum, um ou dois ataques ainda disponíveis.
- **Resumo defensivo** (Funcionalidade): O mapa apresenta a quantidade de bases destruídas, danificadas e ainda não atacadas em cada lado da guerra.
- **Sala de Guerra por clã** (Funcionalidade): K.O.D. e K.O.D.rec passaram a possuir páginas próprias de guerra por meio das rotas dinâmicas /war/kod e /war/kod-rec.
- **Navegação contextual por clã** (Melhoria): O Hero, o resumo da guerra e o seletor de clãs passaram a respeitar o clã atualmente selecionado.
- **Dashboard unificado** (Melhoria): A página inicial agora redireciona para o painel completo do clã principal, eliminando uma implementação duplicada e incompleta.
- **Identificação correta no seletor** (Melhoria): O seletor reconhece o clã atual tanto nas rotas /clans/[slug] quanto nas rotas /war/[clan].
- **Diagnóstico de erros da Clash API** (Correção): O sistema agora diferencia histórico privado, IP não autorizado e indisponibilidade temporária da API.
- **Tipagem dos participantes da guerra** (Técnico): Foram adicionados os modelos de membros, ataques realizados e melhores ataques recebidos.
- **Fundação para inteligência de guerra** (Técnico): A estrutura atual prepara o portal para Timeline, histórico por jogador, histórico por base e análises de desempenho.

---

## v0.5.0 — War Center

Data registrada: 2026-07-29

Primeira versão da Sala de Guerra, com uma página dedicada ao acompanhamento da guerra atual utilizando dados reais da Clash of Clans API.

- **Sala de Guerra** (Funcionalidade): Criada uma página dedicada para acompanhar a guerra atual do clã.
- **Dados reais da guerra** (Funcionalidade): A Sala de Guerra exibe o placar, as estrelas, a destruição, os ataques realizados e o tamanho da guerra utilizando a API oficial do Clash of Clans.
- **Contagem regressiva** (Funcionalidade): Adicionado um contador atualizado automaticamente para exibir o tempo restante da preparação ou da batalha.
- **Visão geral reutilizável** (Melhoria): O componente de guerra foi reutilizado entre o painel principal e a página dedicada, evitando duplicação de código.
- **Nomenclatura arquitetural** (Melhoria): O componente CurrentWarPreview foi renomeado para WarOverview para representar melhor sua responsabilidade dentro do projeto.
- **Normalização das datas** (Correção): Corrigido o tratamento das datas retornadas pela Clash API, impedindo valores inválidos no contador da guerra.
- **Base do War Center** (Técnico): Estruturada a página que receberá futuras funcionalidades de análise e acompanhamento das guerras.

---

## v0.4.0 — Inteligência de jogadores

Data registrada: 2026-07-26

Integração com os perfis individuais dos jogadores para exibir informações competitivas mais completas e confiáveis.

- **Integração com a Player API** (Funcionalidade): O portal passou a consultar individualmente o perfil de cada jogador utilizando o endpoint oficial de jogadores da Clash of Clans API.
- **Liga individual atualizada** (Funcionalidade): A liga atual dos jogadores agora utiliza prioritariamente o campo leagueTier retornado pelo perfil individual.
- **Melhor temporada ranqueada** (Funcionalidade): Os cards passaram a exibir os troféus e a colocação da melhor temporada registrada na Liga Lendária.
- **Fallback de informações** (Melhoria): Quando os dados individuais não estão disponíveis, o portal utiliza as informações básicas presentes na lista de membros do clã.
- **Tratamento de jogadores sem ranking** (Melhoria): Informações como Unranked são ocultadas quando não representam uma classificação competitiva válida.
- **Resiliência no carregamento** (Melhoria): Uma falha na consulta de um jogador não impede que os demais membros do clã sejam carregados normalmente.
- **Separação entre Clan e Player** (Técnico): Os dados de clã e jogador passaram a utilizar modelos independentes, preservando as responsabilidades de cada endpoint.
- **Serviço especializado de jogadores** (Técnico): Criado o arquivo services/player.service.ts para centralizar as consultas aos perfis individuais.
- **Tipagem completa de jogadores** (Técnico): Criado o arquivo types/player.ts com os tipos utilizados pelos dados retornados pelo endpoint oficial de jogadores.
- **Cache de consultas** (Técnico): As consultas individuais receberam cache com revalidação periódica para reduzir chamadas repetidas à API.
- **Composição de dados** (Técnico): Criada uma estrutura que combina os dados básicos do membro com seu perfil individual sem modificar o modelo original do clã.

---

## v0.3.0 — Formação dos clãs

Data registrada: 2026-07-26

Nova experiência visual para consulta dos membros dos clãs Kings of Doom.

- **Lista completa de membros** (Funcionalidade): Adicionada uma seção responsiva com todos os jogadores atualmente pertencentes ao clã selecionado.
- **Cards individuais de jogadores** (Funcionalidade): Cada membro agora possui um card com Centro de Vila, cargo, ranking, troféus, doações e nível de experiência.
- **Imagens dos Centros de Vila** (Funcionalidade): Adicionadas imagens reais dos Centros de Vila com escala e posicionamento configuráveis individualmente.
- **Brasões das ligas** (Funcionalidade): Os cards agora exibem o brasão e o nome da liga atual de cada jogador.
- **Identificação visual de cargos** (Melhoria): Líderes, co-líderes, anciãos e membros receberam badges visuais diferentes.
- **Layout responsivo** (Melhoria): A grade de membros foi adaptada para celulares, tablets, notebooks e monitores grandes.
- **Biblioteca central de assets** (Técnico): Os caminhos e ajustes das imagens dos Centros de Vila passaram a ser controlados pelo arquivo config/assets.ts.

---

## v0.2.0 — Navegação entre clãs

Data registrada: 2026-07-25

Implementação da navegação dinâmica entre os clãs do ecossistema Kings of Doom.

- **Rotas dinâmicas de clãs** (Funcionalidade): Cada clã passou a possuir uma rota própria utilizando um identificador amigável.
- **Seletor de clãs** (Funcionalidade): A barra de navegação recebeu um seletor para alternar rapidamente entre K.O.D. e K.O.D.rec.
- **Preservação do idioma** (Melhoria): O idioma atual permanece ativo durante a navegação entre os clãs.
- **Serviços especializados** (Técnico): As consultas de clã e guerra foram separadas em serviços independentes.

---

## v0.1.0 — Fundação do Command Center

Data registrada: 2026-07-24

Primeira versão funcional do painel oficial Kings of Doom.

- **Dashboard principal** (Funcionalidade): Criação do painel inicial com informações gerais do clã.
- **Integração com a Clash of Clans API** (Funcionalidade): O portal passou a consultar informações reais diretamente da API oficial.
- **Prévia da guerra atual** (Funcionalidade): Adicionada uma seção para acompanhar o estado da guerra em andamento.
- **Infraestrutura de produção** (Técnico): Configuração do Next.js, Nginx, PM2, HTTPS e comunicação com a API por IP fixo.
