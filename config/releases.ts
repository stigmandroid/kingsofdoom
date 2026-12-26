/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * config/releases.ts
 *
 * Responsabilidade:
 * Centralizar o histórico público de versões, atualizações
 * e o roadmap do Kings of Doom Command Center.
 *
 * Cada versão registra as funcionalidades adicionadas,
 * melhorias realizadas, correções importantes e mudanças
 * técnicas da aplicação.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 26/12/2026
 * ==========================================================
 */

/**
 * Define os tipos de alteração que podem aparecer em uma
 * versão do portal.
 */
export type ReleaseChangeType = "feature" | "improvement" | "fix" | "technical";

/**
 * Representa uma alteração individual pertencente a uma
 * versão do projeto.
 */
export type ReleaseChange = {
  /**
   * Categoria da alteração.
   */
  type: ReleaseChangeType;

  /**
   * Título resumido da alteração.
   */
  title: string;

  /**
   * Explicação complementar da alteração.
   */
  description: string;
};

/**
 * Representa uma versão publicada do portal.
 */
export type Release = {
  /**
   * Identificador público da versão.
   *
   * Exemplo:
   * 0.4.0
   */
  version: string;

  /**
   * Nome público da versão.
   */
  title: string;

  /**
   * Data de publicação no formato ISO.
   */
  date: string;

  /**
   * Resumo principal da versão.
   */
  summary: string;

  /**
   * Indica se esta é a versão atualmente publicada.
   */
  current?: boolean;

  /**
   * Lista completa de alterações pertencentes à versão.
   */
  changes: ReleaseChange[];
};

/**
 * Status disponíveis para cada etapa do roadmap.
 */
export type RoadmapStatus = "in-development" | "next" | "planned" | "future";

/**
 * Representa uma funcionalidade planejada dentro de uma
 * determinada etapa do roadmap.
 */
export type RoadmapItem = {
  /**
   * Nome público da funcionalidade.
   */
  title: string;

  /**
   * Explicação resumida do que será desenvolvido.
   */
  description: string;
};

/**
 * Representa uma fase de desenvolvimento do portal.
 */
export type RoadmapPhase = {
  /**
   * Identificador numérico da fase.
   */
  phase: number;

  /**
   * Nome público da fase.
   */
  title: string;

  /**
   * Estado atual da fase.
   */
  status: RoadmapStatus;

  /**
   * Resumo do objetivo principal da fase.
   */
  description: string;

  /**
   * Funcionalidades pertencentes à fase.
   */
  items: RoadmapItem[];
};

/**
 * Histórico de versões do Kings of Doom Command Center.
 *
 * As versões mais recentes devem permanecer no início
 * da lista.
 */
export const releases: Release[] = [
  {
    "version": "1.5.0",
    "title": "Shared Visual Experience & Source Maintenance",
    "date": "2026-12-26",
    "current": true,
    "summary": "Consolidação do motor visual compartilhado, identidade exclusiva Royal Edition para a escalação competitiva e manutenção técnica do Command Center.",
    "changes": [
      {
        "type": "technical",
        "title": "Motor visual compartilhado",
        "description": "Centralização dos efeitos em components/effects, incluindo a landing da KODA, sem controle independente de Spotlight e revelação; demonstrações e Studio preservados."
      },
      {
        "type": "improvement",
        "title": "Identidade visual do portal",
        "description": "Iluminação ambiental suave, partículas, profundidade e transições consistentes; remoção dos raios diagonais estáticos e do corte horizontal na página de novidades."
      },
      {
        "type": "improvement",
        "title": "Entrada dos personagens",
        "description": "Entrada lateral animada da KODA e do Lúcifer na Home."
      },
      {
        "type": "improvement",
        "title": "Spotlight compartilhado",
        "description": "Intensidade reduzida a 30% da referência original, com destaque na superfície ativa mais interna e iluminação externa discreta."
      },
      {
        "type": "improvement",
        "title": "Bordas e elevação",
        "description": "Bordas douradas e reflexos discretos; elevação de 7 px nos cards independentes e 2 px nas linhas, sem deslocar containers estruturais."
      },
      {
        "type": "improvement",
        "title": "Scroll Reveal",
        "description": "Revelação progressiva de 1,1 s, escalonamento de 70 ms limitado a 280 ms e nova revelação ao reabrir seções expansíveis."
      },
      {
        "type": "fix",
        "title": "Navegação entre páginas",
        "description": "Retorno imediato ao topo nas mudanças de rota, preservando rolagens suaves explicitamente solicitadas."
      },
      {
        "type": "improvement",
        "title": "Reflexos na navegação",
        "description": "Reflexo luminoso nos controles de recrutamento, seletor de clãs, menu mobile e atalhos do rodapé."
      },
      {
        "type": "improvement",
        "title": "Padronização das páginas",
        "description": "Aplicação do motor compartilhado na Home, guerras e histórico, CWL, eventos, membros, landing KODA e novidades; refinamento de tabelas, cards e estados de indisponibilidade."
      },
      {
        "type": "feature",
        "title": "Royal Edition",
        "description": "Identidade exclusiva da escalação competitiva da CWL, com borda dourada permanente, fundo levemente dourado e quatro efeitos complementares."
      },
      {
        "type": "feature",
        "title": "Royal Energy",
        "description": "Quatro segmentos luminosos sincronizados, separados por 25% do perímetro arredondado."
      },
      {
        "type": "feature",
        "title": "Royal Voltage",
        "description": "Descargas elétricas douradas discretas em substituição ao Royal Inferno experimental, com 3 a 5 instâncias ativas distribuídas pelo perímetro e frequência ampliada."
      },
      {
        "type": "feature",
        "title": "Royal Ascension",
        "description": "Entrada sequencial de titulares e reservas, preservando iluminação dourada da borda e acrescentando reflexo diagonal interno de 700 ms, iniciado 120 ms após a entrada de cada card."
      },
      {
        "type": "feature",
        "title": "Royal Particles",
        "description": "Partículas douradas ascendentes contínuas, distribuídas por toda a altura do painel, sem pulsos coletivos."
      },
      {
        "type": "improvement",
        "title": "Responsividade dos efeitos",
        "description": "Contornos arredondados respeitados, efeitos proporcionais em telas menores e ausência de rolagem horizontal na homologação visual."
      },
      {
        "type": "technical",
        "title": "Ciclo de vida dos efeitos",
        "description": "Controle de animação por visibilidade, limpeza de recursos e tratamento de preferência por movimento reduzido; teste específico de acessibilidade ainda pendente."
      },
      {
        "type": "technical",
        "title": "Auditoria do código-fonte",
        "description": "Revisão do inventário original de 248 arquivos, padronização de autoria e revisão direcionada de cabeçalhos e comentários, preservando o padrão existente."
      },
      {
        "type": "fix",
        "title": "CWL e respostas da API",
        "description": "Tratamento direcionado de respostas esperadas de guerra privada ou CWL indisponível, mantendo diagnóstico de IP inválido e erros inesperados."
      },
      {
        "type": "technical",
        "title": "Elegibilidade de coleta",
        "description": "Predicado restringido a motivos ativos de evento competitivo ou usuário; motivos exclusivamente organizacionais ou legados não bastam. Integração operacional ainda requer avaliação própria."
      },
      {
        "type": "technical",
        "title": "Homologação e integração",
        "description": "TypeScript e build Next.js 16.2.11 aprovados, 66/66 páginas estáticas; PR #12 integrado ao main (3ed54a9). Homologação visual final J.6O: 10/10, incluindo mobile. Validação HTTP final da VPS ainda não apresentada."
      }
    ]
  },
  {
  "version": "1.4.0",
  "title": "KODA Premium Experience & Global Localization",
  "date": "2026-12-23",
  "current": false,
  "summary": "Nova experiência pública da KODA, apresentação dos planos Premium e ampliação da internacionalização do Command Center em português, inglês e espanhol.",
  "changes": [
    {
      "type": "feature",
      "title": "Nova página pública da KODA",
      "description": "Landing redesenhada com identidade própria, apresentação dos planos Free, Jogador Premium e Clã Premium, benefícios e exemplos de uso no WhatsApp."
    },
    {
      "type": "feature",
      "title": "Demonstrações interativas dos planos",
      "description": "Experiências demonstrativas de recursos para jogadores e clãs, com isolamento das demonstrações e conteúdo localizado."
    },
    {
      "type": "feature",
      "title": "KODA Studio",
      "description": "Prévia de cards, temas e personalizações visuais, com contrato de geração PNG e personalização R7 preservados."
    },
    {
      "type": "feature",
      "title": "Internacionalização do Command Center",
      "description": "Interface em português do Brasil, inglês e espanhol, com idioma determinado pela URL, navegação e rodapé localizados e glossário centralizado de termos do Clash."
    },
    {
      "type": "improvement",
      "title": "Localização das páginas internas",
      "description": "Painel, guerras e histórico, CWL e inteligência competitiva, eventos, Jogos do Clã, Raide de Fim de Semana, membros, perfis e interface de novidades receberam traduções de títulos, tabelas, estados, botões e indicadores."
    },
    {
      "type": "improvement",
      "title": "Formatação e nomenclatura",
      "description": "Datas, números e terminologia do jogo adaptados ao idioma, preservando nomes próprios de jogadores e clãs."
    },
    {
      "type": "fix",
      "title": "Centralização do painel principal",
      "description": "Correção do alinhamento horizontal do card de descrição, observada na versão em espanhol."
    },
    {
      "type": "technical",
      "title": "Validação local",
      "description": "Testes da landing nos três idiomas, demonstrações, Studio PNG, personalização R7 aprovados; TypeScript e build de produção concluídos."
    },
    {
      "type": "technical",
      "title": "Escopo de localização remanescente",
      "description": "Tradução integral do histórico antigo de novidades, roadmap público, mensagens secundárias e PNGs originais permanece para revisão; a experiência visual compartilhada foi homologada na v1.5.0."
    }
  ]
},
  {
    version: "1.3.0",
    title: "Histórico da CWL e perfis dos clãs",
    date: "2026-12-15",
    current: false,
    summary:
      "As edições arquivadas da CWL ganharam detalhes por rodada e acesso ao resultado do Passe de Temporada. O rodapé também ganhou atalhos para abrir os clãs no jogo.",
    changes: [
      {
        type: "fix",
        title: "Promoções e rebaixamentos por edição da CWL",
        description:
          "A classificação histórica usa a liga disputada em cada edição e aplica os cortes vigentes naquela data, incluindo as regras temporárias de 2026 e a mudança de outubro.",
      },
      {
        type: "feature",
        title: "Rodadas e confrontos das edições arquivadas",
        description:
          "O histórico mostra o placar por rodada e dá acesso aos confrontos preservados, com os ataques e resultados dos jogadores. O link de volta mantém a edição selecionada.",
      },
      {
        type: "feature",
        title: "Vencedores do Passe de Temporada no histórico",
        description:
          "Cada edição exibe o vencedor oficial registrado para aquele clã. Quando a lista original de participantes foi preservada, também é possível rever a animação do sorteio.",
      },
      {
        type: "improvement",
        title: "Perfis dos clãs no rodapé",
        description:
          "Os botões compactos de K.O.D. e K.O.D.rec exibem o brasão e a liga atual da CWL e abrem os perfis no Clash of Clans. O rodapé se adapta a telas menores.",
      },
      {
        type: "improvement",
        title: "Ícone da liga atual no painel do clã",
        description:
          "O painel inicial mostra o ícone ao lado do nome da liga da CWL, de acordo com a divisão atual de cada clã.",
      },
    ],
  },

  {
    version: "1.2.0",
    title: "Recrutamento e convocação da CWL",
    date: "2026-12-13",
    current: false,
    summary:
      "O site ganhou um contato direto para recrutamento e uma ordem sugerida para preencher vagas na CWL com base no desempenho competitivo.",
    changes: [
      {
        type: "feature",
        title: "Recrutamento pelo WhatsApp",
        description:
          "O botão Quero entrar está na navegação do desktop e do celular. Ele abre o contato de recrutamento com uma mensagem pronta que identifica o site como origem.",
      },
      {
        type: "improvement",
        title: "Contatos da KODA padronizados",
        description:
          "A página da assistente usa a marca KODA no feminino e botões com o ícone oficial do WhatsApp. O botão Conhecer a KODA abre a conversa com a assistente.",
      },
      {
        type: "feature",
        title: "Ordem de convocação para vagas na CWL",
        description:
          "O card Fora da escalação sugerida apresenta primeiro os elegíveis sem vaga e organiza os demais por tamanho da amostra e desempenho competitivo dentro de cada grupo. A liderança pode consultar as métricas e os requisitos que faltaram antes de decidir.",
      },
      {
        type: "fix",
        title: "Diferenças de destruição no comparativo da CWL",
        description:
          "A análise individual mostra a diferença de destruição média na escala correta de pontos percentuais.",
      },
    ],
  },

  {
    version: "1.1.0",
    title: "Arsenal do jogador e Jogos do Clã",
    date: "2026-12-12",
    current: false,
    summary:
      "O perfil do jogador ganha a aba de Equipes e um Arsenal completo. K.O.D. e K.O.D.rec passam a contar com uma rotina mensal para os Jogos do Clã.",

    changes: [
      {
        type: "feature",
        title: "Equipes no Arsenal",
        description:
          "A nova aba reúne as Equipes (Squads), com ícones próprios e indicação do nível ou do estado bloqueado.",
      },
      {
        type: "improvement",
        title: "Coleções completas em três idiomas",
        description:
          "As sete categorias exibem os itens do catálogo, inclusive os ainda bloqueados. Os nomes acompanham o idioma do site em português, inglês e espanhol.",
      },
      {
        type: "feature",
        title: "Portal Portátil, Machado Nevado e Feitiço Heroico",
        description:
          "O Arsenal inclui os novos assets e exibe o Machado Nevado entre os equipamentos lendários, antes dos épicos e comuns.",
      },
      {
        type: "fix",
        title: "Centro de Vila 19 nos cards",
        description:
          "O ícone do CV19 recebeu ajustes de tamanho e centralização nos cards de jogadores.",
      },
      {
        type: "feature",
        title: "Rotina mensal dos Jogos do Clã",
        description:
          "O site agenda referências antes da abertura, coleta pontuações a cada 15 minutos e reconcilia o resultado antes de arquivar. A primeira validação completa está prevista para a edição de dezembro.",
      },
    ],
  },

  {
    version: "1.0.0",
    title: "KODA Competitive Command Center",
    date: "2026-09-21",
    current: false,
    summary:
      "Transformação da página inicial no centro de inteligência competitiva do ecossistema Kings of Doom, conectando dados históricos de K.O.D. e K.O.D.rec à KODA para avaliar elegibilidade, classificar jogadores, sugerir escalações e identificar necessidades reais de recrutamento.",

    changes: [
      {
        type: "feature",
        title: "KODA Competitive Command Center",
        description:
          "A página inicial foi transformada em um Command Center competitivo, reunindo contexto do clã, guerra atual e inteligência KODA em uma única experiência.",
      },
      {
        type: "feature",
        title: "Home contextual por clã",
        description:
          "As rotas /[locale]/clans/kod e /[locale]/clans/kod-rec passaram a representar a Home oficial de cada clã, utilizando o contexto selecionado na Navbar como fonte única das informações exibidas.",
      },
      {
        type: "improvement",
        title: "Contexto unificado pela Navbar",
        description:
          "O seletor de clãs da navegação passou a controlar todo o contexto da Home, incluindo guerra atual, informações do clã e formação competitiva apresentada pela KODA.",
      },
      {
        type: "feature",
        title: "Nova identidade visual da Home",
        description:
          "A Home recebeu um novo Hero oficial com KODA, King e identidade Kings of Doom, consolidando a mensagem Dados vencem guerras como conceito central do Command Center.",
      },
      {
        type: "feature",
        title: "Guerra Agora",
        description:
          "A Home passou a apresentar um resumo compacto da guerra atual do clã selecionado, incluindo placar, estrelas, destruição, ataques realizados e tamanho da guerra.",
      },
      {
        type: "feature",
        title: "Informações do Clã",
        description:
          "A página inicial passou a reunir identidade, nível, membros, liga e pontos do clã selecionado em um card compacto integrado ao Command Center.",
      },
      {
        type: "feature",
        title: "Pool competitivo unificado",
        description:
          "K.O.D. e K.O.D.rec passaram a formar um único pool competitivo para análise da KODA, permitindo que desempenho determine a formação da CWL independentemente do clã cotidiano do jogador.",
      },
      {
        type: "feature",
        title: "Janela competitiva móvel de 30 dias",
        description:
          "A inteligência competitiva passou a utilizar evidências recentes dentro de uma janela móvel de 30 dias, evitando que desempenho histórico antigo tenha peso permanente sobre as decisões atuais.",
      },
      {
        type: "feature",
        title: "Motor de elegibilidade KODA",
        description:
          "A KODA passou a avaliar elegibilidade antes da classificação, exigindo amostra competitiva mínima e padrões objetivos de participação, estrelas, destruição e taxa de triplas.",
      },
      {
        type: "feature",
        title: "Estados de elegibilidade",
        description:
          "Os jogadores passaram a ser classificados como elegíveis, provisórios ou inelegíveis, separando insuficiência de evidências de desempenho efetivamente abaixo dos critérios competitivos.",
      },
      {
        type: "feature",
        title: "Classificação competitiva",
        description:
          "Os jogadores elegíveis passaram a ser ordenados por critérios competitivos objetivos, considerando taxa de triplas, média de estrelas, destruição, confiabilidade e volume de ataques.",
      },
      {
        type: "feature",
        title: "Formação sugerida pela KODA",
        description:
          "A KODA passou a distribuir automaticamente os jogadores elegíveis entre as formações competitivas de K.O.D. e K.O.D.rec, respeitando a ordem de classificação.",
      },
      {
        type: "feature",
        title: "Titulares e reservas",
        description:
          "A arquitetura competitiva passou a suportar até 15 titulares e 3 reservas por clã, utilizando exclusivamente jogadores que atendem aos critérios definidos.",
      },
      {
        type: "feature",
        title: "Vagas competitivas reais",
        description:
          "A KODA não completa escalações artificialmente quando não existem jogadores elegíveis suficientes, preservando vagas abertas e evidenciando a necessidade real de recrutamento.",
      },
      {
        type: "feature",
        title: "Necessidade de recrutamento",
        description:
          "O Command Center passou a calcular automaticamente quantas vagas competitivas permanecem abertas para titulares e reservas.",
      },
      {
        type: "technical",
        title: "Integração com os arquivos históricos",
        description:
          "A inteligência competitiva utiliza os dados históricos persistidos de CWL e guerras normais como evidência para avaliação dos jogadores.",
      },
      {
        type: "technical",
        title: "Separação entre elegibilidade, ranking e alocação",
        description:
          "O motor competitivo foi dividido em etapas independentes de evidência, elegibilidade, classificação e alocação, permitindo evolução futura sem acoplamento das regras.",
      },
      {
        type: "improvement",
        title: "Identidade visual unificada",
        description:
          "Hero e Navbar passaram a utilizar o mesmo logotipo oficial do K.O.D. como fonte visual canônica da aplicação.",
      },
      {
        type: "technical",
        title: "Validação em produção",
        description:
          "A nova Home e o motor competitivo foram validados utilizando a base histórica real do ambiente de produção.",
      },
    ],
  },

  {
    version: "0.9.9",
    title: "KODA Public Experience & Assistant Identity",
    date: "2026-09-18",
    current: false,
    summary:
      "Evolução da presença pública do assistente oficial Kings of Doom, consolidando a transição de COC Bot para KODA — Kings of Doom Assistant — com nova identidade visual, landing page redesenhada, personagem oficial, animações, exemplos reais de uso no WhatsApp e integração refinada à navegação do Command Center.",

    changes: [
      {
        type: "feature",
        title: "KODA — Kings of Doom Assistant",
        description:
          "A experiência pública passou a utilizar oficialmente a identidade KODA, consolidando o assistente como produto próprio do ecossistema Kings of Doom.",
      },
      {
        type: "improvement",
        title: "Landing pública completamente redesenhada",
        description:
          "A página /[locale]/cocbot recebeu uma nova composição visual, reorganização de conteúdo, maior destaque para funcionalidades atuais e uma apresentação mais clara da proposta de valor da KODA.",
      },
      {
        type: "feature",
        title: "Personagem visual oficial da KODA",
        description:
          "A página passou a utilizar a personagem oficial da KODA como elemento central da identidade, criando uma presença visual própria e reconhecível para o assistente.",
      },
      {
        type: "improvement",
        title: "Hero animado da KODA",
        description:
          "O Hero recebeu efeitos de iluminação, anéis e movimento suave, aproximando sua linguagem visual dos elementos animados utilizados na página principal do Command Center.",
      },
      {
        type: "feature",
        title: "Exemplos reais do WhatsApp",
        description:
          "A landing passou a exibir screenshots reais de alertas, eventos e interações da KODA no WhatsApp, permitindo visualizar diretamente como o assistente atua dentro dos grupos.",
      },
      {
        type: "improvement",
        title: "Comunicação focada em inteligência e informação",
        description:
          "O conteúdo foi refinado para deixar explícito que a KODA organiza informações, acompanha eventos e mantém o reino informado, sem automatizar a jogabilidade do usuário.",
      },
      {
        type: "improvement",
        title: "KODA na navegação principal",
        description:
          "O item anteriormente identificado como COC Bot na Navbar e no menu mobile passou a utilizar a marca KODA, mantendo a rota pública já existente.",
      },
      {
        type: "technical",
        title: "Compatibilidade preservada da rota pública",
        description:
          "A mudança de identidade foi realizada sem alterar a rota /[locale]/cocbot, preservando links existentes, integrações e compatibilidade com os fluxos já publicados.",
      },
    ],
  },

  {
    version: "0.9.8",
    title: "CWL Season Pass Reliability & Ceremony Experience",
    date: "2026-09-12",
    current: false,
    summary:
      "Fortalecimento do ciclo completo do Passe de Temporada da CWL, corrigindo a associação entre temporada e clã, integrando a criação do evento ao arquivamento definitivo da liga, protegendo o congelamento contra snapshots incompletos e transformando a cerimônia em uma experiência individual exibida quando cada usuário realmente chega à seção do sorteio.",

    changes: [
      {
        type: "fix",
        title: "Correção do vencedor de temporada anterior",
        description:
          "O Passe deixou de utilizar simplesmente o último evento persistido do clã como referência, impedindo que o vencedor de uma CWL anterior seja apresentado como resultado da temporada atual.",
      },
      {
        type: "technical",
        title: "Identidade por temporada e clã",
        description:
          "O ciclo do Passe passou a utilizar de forma determinística a combinação season + clanTag, preservando eventos históricos independentes e garantindo que cada clã possua no máximo um sorteio por temporada.",
      },
      {
        type: "technical",
        title: "Integração com o CWL Archive",
        description:
          "O encerramento definitivo da CWL passou a garantir automaticamente a criação do evento do Passe a partir do snapshot histórico completo, reduzindo a dependência da disponibilidade posterior da Clash API.",
      },
      {
        type: "fix",
        title: "Fallback pós-CWL por temporada correta",
        description:
          "Quando a Clash API deixa de disponibilizar a temporada encerrada, a rota do Passe passa a utilizar a última CWL arquivada como fonte oficial da season e consulta exclusivamente o evento correspondente.",
      },
      {
        type: "technical",
        title: "Agendamento baseado no encerramento real",
        description:
          "O horário do Passe passou a ser calculado a partir do endTime real da última guerra da temporada, mantendo o sorteio oficial às 12:00 do dia seguinte no fuso America/Sao_Paulo.",
      },
      {
        type: "fix",
        title: "Proteção contra snapshot parcial",
        description:
          "O encerramento da temporada somente é considerado definitivo quando todas as warTags disponíveis foram recuperadas e todas as guerras carregadas estão em warEnded, evitando congelar elegíveis com dados incompletos.",
      },
      {
        type: "technical",
        title: "Criação idempotente do evento",
        description:
          "A criação do Passe pode ser executada repetidamente com segurança, reutilizando o evento existente da mesma season + clanTag e preservando vencedores já sorteados ou revelados.",
      },
      {
        type: "improvement",
        title: "Cerimônia disponível após o horário oficial",
        description:
          "A animação deixou de ficar limitada a uma curta janela após revealAt e passou a permanecer disponível para cada navegador até sua primeira visualização daquela combinação de clã e temporada.",
      },
      {
        type: "improvement",
        title: "Cerimônia iniciada somente quando visível",
        description:
          "A animação oficial agora começa apenas quando o usuário realmente chega à área do Passe na página, utilizando IntersectionObserver para evitar que a cerimônia aconteça fora da viewport.",
      },
      {
        type: "improvement",
        title: "Uma cerimônia por navegador e temporada",
        description:
          "A visualização é registrada em localStorage por clanTag + season, fazendo com que cada navegador veja automaticamente a cerimônia uma única vez e, nas visitas seguintes, acesse diretamente o resultado oficial.",
      },
      {
        type: "technical",
        title: "Resultado permanece exclusivamente server-side",
        description:
          "A mudança visual não altera o sorteio real: o vencedor continua sendo escolhido e persistido exclusivamente no servidor, enquanto o frontend atua somente como camada de apresentação.",
      },
    ],
  },

  {
    version: "0.9.7",
    title: "Player Arsenal Visual System & COC Bot Public Experience",
    date: "2026-09-09",
    current: false,
    summary:
      "Consolidação da identidade visual do Arsenal do Jogador e expansão da presença pública do COC Bot, com padronização dos estados maximizados, correção e enquadramento dos assets, localização completa em Português do Brasil, validação responsiva, landing page mobile-first, integração à navegação institucional e criação da identidade visual oficial do COC Bot.",

    changes: [
      {
        type: "improvement",
        title: "Sistema visual de itens maximizados",
        description:
          "O Arsenal do Jogador passou a utilizar uma linguagem visual consistente para unidades e equipamentos no nível máximo, concentrando o estado em bordas, badges de nível e glow dourado em vez de indicadores textuais de MAX.",
      },
      {
        type: "improvement",
        title: "Dourado oficial para estado máximo",
        description:
          "O dourado #FACC15 foi consolidado como principal cor de destaque para assets maximizados, alinhando Heróis, Equipamentos, Tropas, Feitiços, Máquinas de Cerco e Pets à identidade visual do Command Center.",
      },
      {
        type: "improvement",
        title: "Raridade dos Equipamentos preservada",
        description:
          "A diferenciação entre equipamentos comuns e épicos permanece concentrada no fundo dos cards, utilizando azul para itens comuns e roxo/fúcsia para itens épicos, enquanto o estado maximizado é comunicado pelo contorno dourado.",
      },
      {
        type: "technical",
        title: "Ajustes individuais de assets",
        description:
          "O catálogo central de assets passou a ser utilizado para calibrar escala e posicionamento individual de imagens através de scale, translateX e translateY, evitando alterações globais para corrigir unidades específicas.",
      },
      {
        type: "fix",
        title: "Correções de enquadramento do Arsenal",
        description:
          "Foram realizados ajustes individuais de tamanho e posicionamento em Heróis, Equipamentos, Tropas, Máquinas de Cerco e Pets que apresentavam enquadramento inconsistente dentro dos cards.",
      },
      {
        type: "fix",
        title: "Correção final dos assets do Arsenal",
        description:
          "Foram substituídos assets incorretos de Tropas, Máquinas de Cerco, Pets e Equipamentos utilizando os recursos disponíveis no Fan Kit, eliminando imagens provisórias, ausentes ou incompatíveis com as unidades exibidas.",
      },
      {
        type: "improvement",
        title: "Localização completa do Arsenal",
        description:
          "Os nomes exibidos em Português do Brasil foram revisados e padronizados em Equipamentos, Tropas, Feitiços, Máquinas de Cerco e Pets, reduzindo divergências entre a nomenclatura interna da API e a apresentação ao jogador.",
      },
      {
        type: "improvement",
        title: "Enquadramento final do Arsenal",
        description:
          "Os assets foram revisados e calibrados individualmente para manter proporção, centralização e peso visual consistentes entre Heróis, Equipamentos, Tropas, Feitiços, Máquinas de Cerco e Pets.",
      },
      {
        type: "technical",
        title: "Componentes integrados aos ajustes individuais",
        description:
          "Os componentes visuais do Arsenal foram atualizados para aplicar corretamente scale, translateX e translateY definidos em config/assets.ts, separando o posicionamento individual dos efeitos de hover e mantendo o catálogo como fonte única de configuração visual.",
      },
      {
        type: "improvement",
        title: "Validação responsiva final do Arsenal",
        description:
          "O Arsenal do Jogador foi revisado e validado em desktop e dispositivos móveis, confirmando consistência de enquadramento, legibilidade, navegação entre categorias e comportamento responsivo dos cards.",
      },
      {
        type: "feature",
        title: "Landing page pública do COC Bot",
        description:
          "Foi criada a primeira página pública do COC Bot em /[locale]/cocbot, apresentando proposta de valor, funcionalidades atuais, próximos recursos, benefícios para lideranças e jogadores e chamadas para contato.",
      },
      {
        type: "improvement",
        title: "Experiência mobile-first do COC Bot",
        description:
          "A landing pública foi construída priorizando dispositivos móveis, com hero responsivo, CTAs de grande área de toque, cards adaptativos e reorganização progressiva para telas maiores.",
      },
      {
        type: "feature",
        title: "COC Bot na navegação principal",
        description:
          "O COC Bot passou a integrar a Navbar e o menu mobile do Kings of Doom Command Center através de uma rota localizada própria.",
      },
      {
        type: "technical",
        title: "LocaleShell refinado",
        description:
          "O LocaleShell passou a excluir da estrutura institucional somente a rota de verificação /[locale]/cocbot/verify/[token], permitindo que a landing pública do COC Bot utilize normalmente Navbar e Footer.",
      },
      {
        type: "feature",
        title: "Identidade visual oficial do COC Bot",
        description:
          "Foi criada a primeira identidade visual oficial do produto, combinando dark navy, slate, dourado e elementos tecnológicos em uma linguagem compatível com o Command Center sem depender visualmente do logotipo do clã.",
      },
      {
        type: "feature",
        title: "Logotipo oficial do COC Bot",
        description:
          "O COC Bot recebeu um logotipo próprio com robô coroado, escudo e wordmark, incluindo versão transparente preparada para utilização na interface web.",
      },
      {
        type: "improvement",
        title: "Hero da landing com identidade oficial",
        description:
          "O mock visual temporário do Hero foi substituído pelo logotipo oficial do COC Bot, reforçando a identificação imediata do produto e a consistência da página.",
      },
      {
        type: "feature",
        title: "Imagem oficial para perfil do WhatsApp",
        description:
          "Foi criada uma composição quadrada específica para o perfil do COC Bot no WhatsApp, utilizando o logotipo oficial sobre fundo dark navy com elementos tecnológicos e iluminação dourada.",
      },
      {
        type: "technical",
        title: "Direção visual compartilhada",
        description:
          "A atualização consolidou uma base visual comum entre o Command Center e o COC Bot: dark navy e slate como estrutura, dourado como destaque principal e cores específicas preservadas apenas quando carregam significado funcional, como raridade de equipamentos.",
      },
    ],
  },

  {
    version: "0.9.6",
    title: "COC Bot Verification Gateway",
    date: "2026-09-06",
    current: false,
    summary:
      "Integração inicial entre o Kings of Doom Command Center e o COC Bot, criando uma experiência web segura para verificação de contas do Clash of Clans, comunicação privada entre as duas aplicações, sessões temporárias e suporte localizado em Português do Brasil e Inglês.",

    changes: [
      {
        type: "feature",
        title: "Página segura de verificação do COC Bot",
        description:
          "Foi criada uma rota dedicada para permitir que jogadores confirmem a propriedade de suas contas do Clash of Clans através de uma interface web temporária integrada ao Command Center.",
      },
      {
        type: "feature",
        title: "Identificação da conta em verificação",
        description:
          "A página de verificação passou a apresentar nome e tag do jogador antes do envio do API Token, deixando explícita qual conta será vinculada ao perfil do usuário no COC Bot.",
      },
      {
        type: "feature",
        title: "Integração com Clash API Token",
        description:
          "O usuário pode informar o API Token gerado pelo Clash of Clans para confirmar a propriedade da conta através do fluxo de verificação iniciado pelo COC Bot.",
      },
      {
        type: "feature",
        title: "Sessões temporárias de verificação",
        description:
          "Cada processo iniciado pelo COC Bot utiliza uma sessão individual e temporária, associando o usuário do WhatsApp à conta Clash que está sendo confirmada.",
      },
      {
        type: "feature",
        title: "Estados completos da verificação",
        description:
          "A interface passou a tratar carregamento, sessão válida, link inválido, sessão expirada e confirmação concluída através de estados visuais próprios.",
      },
      {
        type: "feature",
        title: "Internacionalização da verificação",
        description:
          "A experiência do COC Bot foi integrada ao next-intl do Command Center, com suporte inicial a Português do Brasil e Inglês através das rotas localizadas do portal.",
      },
      {
        type: "improvement",
        title: "Interface independente do Command Center",
        description:
          "As páginas do COC Bot passaram a utilizar uma composição visual própria, sem Navbar e Footer do portal principal, preservando foco, simplicidade e legibilidade no processo de verificação.",
      },
      {
        type: "technical",
        title: "LocaleShell",
        description:
          "Foi criada uma camada de layout capaz de identificar rotas especiais do COC Bot e renderizá-las fora da estrutura visual padrão sem alterar o comportamento das demais páginas localizadas.",
      },
      {
        type: "technical",
        title: "Gateway privado para sessões do COC Bot",
        description:
          "Foi criada uma rota server-side para consultar sessões de verificação diretamente na API privada do COC Bot, mantendo credenciais e segredos exclusivamente no servidor.",
      },
      {
        type: "technical",
        title: "Gateway privado para confirmação de conta",
        description:
          "O envio do Clash API Token é recebido pelo backend do Command Center e encaminhado à API privada do COC Bot sem expor o segredo interno de comunicação ao navegador.",
      },
      {
        type: "technical",
        title: "Comunicação local entre aplicações",
        description:
          "A arquitetura foi preparada para permitir que Kings of Doom Command Center e COC Bot se comuniquem internamente na mesma VPS através de uma API privada não exposta diretamente à internet.",
      },
      {
        type: "technical",
        title: "Separação entre produto web e automação",
        description:
          "O COC Bot permanece como aplicação independente do Command Center, enquanto o portal atua como camada web segura para fluxos que exigem interação fora do WhatsApp.",
      },
      {
        type: "technical",
        title: "Proteção do Clash API Token",
        description:
          "O API Token informado pelo jogador é utilizado exclusivamente durante a tentativa de confirmação e não é persistido pelo Command Center.",
      },
      {
        type: "improvement",
        title: "Experiência mobile-first",
        description:
          "A página de verificação foi construída com foco em dispositivos móveis, considerando que o acesso normalmente será iniciado através de um link recebido diretamente no WhatsApp.",
      },
    ],
  },
  {
    version: "0.9.5",
    title: "War Archive Reliability & Event History UX",
    date: "2026-09-01",
    current: false,
    summary:
      "Fortalecimento da confiabilidade do War Archive e refinamento da experiência histórica do Player Intelligence, corrigindo duplicidades causadas por alterações de horários da Clash API e reorganizando os painéis de Jogos do Clã e Raid Weekend para desktop e dispositivos móveis.",

    changes: [
      {
        type: "fix",
        title: "Correção de guerras duplicadas",
        description:
          "O War Archive passou a reconhecer como uma única guerra snapshots de preparation, inWar e warEnded mesmo quando a Clash API altera os horários do confronto durante seu ciclo de vida.",
      },
      {
        type: "technical",
        title: "Reconciliação da identidade das guerras",
        description:
          "A identificação histórica passou a procurar guerras compatíveis pelo clã monitorado, adversário, tamanho da guerra e proximidade temporal antes de gerar uma nova identidade, reduzindo duplicidades provocadas por alterações de timestamps.",
      },
      {
        type: "fix",
        title: "Snapshots de preparação fora do histórico individual",
        description:
          "Registros ainda em preparation deixaram de ser apresentados como guerras históricas do jogador, impedindo cards provisórios com zero ataques e zero estrelas.",
      },
      {
        type: "technical",
        title: "Preservação de participações sem ataque",
        description:
          "O filtro do histórico permanece baseado no estado da guerra, preservando corretamente jogadores que participaram de guerras encerradas mesmo quando não utilizaram seus ataques.",
      },
      {
        type: "fix",
        title: "Limpeza de registro histórico duplicado",
        description:
          "Um snapshot provisório duplicado identificado após alteração dos horários de uma guerra foi auditado e removido com segurança do SQLite de produção, preservando integralmente o confronto definitivo e seus ataques.",
      },
      {
        type: "improvement",
        title: "Jogos do Clã responsivo",
        description:
          "O painel individual dos Jogos do Clã foi reorganizado para ocupar corretamente a largura disponível, melhorar a leitura em dispositivos móveis e manter uma composição consistente no desktop.",
      },
      {
        type: "improvement",
        title: "Indicadores históricos alinhados",
        description:
          "Os indicadores de Jogos do Clã e Raid Weekend passaram a reservar uma área uniforme para seus rótulos, mantendo os valores alinhados mesmo quando os títulos ocupam quantidades diferentes de linhas.",
      },
      {
        type: "improvement",
        title: "Badges de participação padronizados",
        description:
          "Os contadores de participação dos painéis históricos passaram a utilizar uma linguagem visual consistente entre Guerra, CWL, Jogos do Clã e Raid Weekend.",
      },
      {
        type: "improvement",
        title: "Histórico recente controlado",
        description:
          "Os painéis de eventos passaram a limitar a quantidade de registros recentes apresentados no perfil, preservando o histórico completo no SQLite sem permitir crescimento vertical ilimitado dos cards.",
      },
      {
        type: "improvement",
        title: "Raid Weekend refinado no desktop",
        description:
          "O cabeçalho do Raid Weekend foi reorganizado com o contador de participações alinhado ao título e melhor distribuição dos elementos em telas largas.",
      },
      {
        type: "technical",
        title: "Fundação para Histórico Completo",
        description:
          "A separação entre dados persistidos e registros recentes exibidos no perfil prepara o Player Intelligence para uma futura área completa de histórico com paginação, filtros e evolução temporal.",
      },
    ],
  },

  {
    version: "0.9.4",
    title: "Player Event History & Raid Reliability",
    date: "2026-08-31",
    current: false,
    summary:
      "Expansão do Player Intelligence com histórico individual de Jogos do Clã e Raid Weekend, reorganização da área histórica dos jogadores e fortalecimento da persistência de Raid Weekend para preservar continuamente participação e desempenho dos membros.",

    changes: [
      {
        type: "feature",
        title: "Histórico individual dos Jogos do Clã",
        description:
          "O perfil do jogador passou a apresentar as participações históricas nos Jogos do Clã, incluindo pontuação, média, melhor resultado, posição e temporadas recentes.",
      },
      {
        type: "feature",
        title: "Histórico individual de Raid Weekend",
        description:
          "O Player Intelligence passou a reconstruir a participação individual nos Raid Weekends diretamente a partir dos registros persistidos no Raid Archive.",
      },
      {
        type: "feature",
        title: "Métricas individuais de Raid Weekend",
        description:
          "O perfil passou a apresentar Capital Gold acumulado, ataques utilizados, ataques disponíveis, taxa de utilização, melhor saque, média por Raid e média por ataque.",
      },
      {
        type: "feature",
        title: "Participações recentes em Raid Weekend",
        description:
          "Os Raid Weekends arquivados passaram a ser apresentados cronologicamente no perfil, permitindo acompanhar ataques e Capital Gold de cada participação.",
      },
      {
        type: "improvement",
        title: "Player Intelligence reorganizado",
        description:
          "A área de histórico foi reorganizada para apresentar Guerra e CWL lado a lado, mantendo Jogos do Clã e Raid Weekend agrupados em uma coluna compacta dedicada aos eventos.",
      },
      {
        type: "technical",
        title: "Player Raid History Service",
        description:
          "Foi criada uma camada dedicada para reconstruir o histórico individual de Raid Weekend através das tabelas raid_weekends e raid_weekend_members.",
      },
      {
        type: "technical",
        title: "Persistência cumulativa protegida",
        description:
          "O UPSERT dos participantes de Raid Weekend passou a preservar os maiores valores cumulativos já observados para ataques, limites e Capital Gold, evitando regressões causadas por snapshots posteriores incompletos.",
      },
      {
        type: "technical",
        title: "Preservação permanente de participantes",
        description:
          "Participantes já observados em um Raid Weekend permanecem no arquivo histórico mesmo que deixem posteriormente o clã ou não apareçam em snapshots seguintes.",
      },
      {
        type: "technical",
        title: "Raid Collector Runner",
        description:
          "Foi criado um runner independente do Next.js para permitir a execução agendada do Raid Collector diretamente pelo servidor.",
      },
      {
        type: "technical",
        title: "Comando dedicado de coleta",
        description:
          "O projeto passou a disponibilizar o comando npm run raid:collect para execução e futura automação do coletor de Raid Weekend.",
      },
      {
        type: "technical",
        title: "Build de produção validado",
        description:
          "A integração dos históricos individuais, persistência protegida e runner do Raid Collector foi validada com sucesso no build de produção do Next.js 16.2.11.",
      },
    ],
  },
  {
    version: "0.9.3",
    title: "Clan Games Intelligence",
    date: "2026-08-29",
    current: false,
    summary:
      "Expansão do Event Intelligence com a primeira estrutura persistente dos Jogos do Clã, incluindo histórico por temporada, participantes preservados, coleta baseada na conquista Games Champion, suporte multi-clã, ciclo de finalização segura e refinamentos responsivos no ranking do Raid Weekend.",

    changes: [
      {
        type: "feature",
        title: "Clan Games Intelligence",
        description:
          "Os Jogos do Clã passaram a integrar a arquitetura de Event Intelligence, criando uma nova camada para acompanhamento e preservação histórica desse evento.",
      },
      {
        type: "feature",
        title: "Histórico persistente dos Jogos do Clã",
        description:
          "Foi criada uma estrutura própria em SQLite para armazenar eventos dos Jogos do Clã e preservar individualmente os participantes associados a cada temporada.",
      },
      {
        type: "feature",
        title: "Ranking individual dos Jogos do Clã",
        description:
          "A interface passou a apresentar a classificação dos participantes com pontuação individual e posição registrada no evento.",
      },
      {
        type: "technical",
        title: "Snapshots da conquista Games Champion",
        description:
          "Foi criada uma estratégia de snapshots da conquista Games Champion para permitir que futuras edições calculem a evolução individual dos jogadores a partir de uma referência capturada antes do evento.",
      },
      {
        type: "technical",
        title: "Coleta automática dos participantes",
        description:
          "O coletor dos Jogos do Clã processa os participantes persistidos do evento, consulta seus perfis e atualiza os snapshots individuais durante o período de acompanhamento.",
      },
      {
        type: "technical",
        title: "Preservação histórica de participantes",
        description:
          "Os participantes permanecem associados ao snapshot do evento mesmo quando deixam posteriormente o clã, evitando a perda do histórico individual durante a coleta.",
      },
      {
        type: "technical",
        title: "Suporte multi-clã",
        description:
          "A arquitetura dos Jogos do Clã foi preparada para manter eventos independentes de K.O.D. e K.O.D.rec através da mesma estrutura de persistência e coleta.",
      },
      {
        type: "technical",
        title: "Lifecycle dos Jogos do Clã",
        description:
          "Foi criada uma camada dedicada ao ciclo de vida do evento, separando coleta, acompanhamento, preparação da finalização e encerramento definitivo.",
      },
      {
        type: "technical",
        title: "Finalização segura",
        description:
          "O encerramento de um evento passou a exigir observações estáveis antes da finalização definitiva, reduzindo o risco de congelar resultados enquanto os dados ainda estão sendo atualizados.",
      },
      {
        type: "feature",
        title: "Primeiro histórico de Jogos do Clã",
        description:
          "Os resultados de Agosto de 2026 foram preservados como primeira edição histórica dos Jogos do Clã no Command Center, incluindo reconciliação dos resultados finais disponíveis.",
      },
      {
        type: "improvement",
        title: "Raid Weekend otimizado para mobile",
        description:
          "O ranking do Raid Weekend foi compactado e reorganizado em dispositivos móveis, reduzindo espaços desnecessários e melhorando a leitura das posições, jogadores, ataques e Capital Gold em telas estreitas.",
      },
      {
        type: "technical",
        title: "Fundação para automação das próximas edições",
        description:
          "A nova arquitetura estabelece a base para que futuras edições utilizem snapshots pré-evento e acompanhamento automático, reduzindo a necessidade de reconstruções manuais após o encerramento.",
      },
      {
        type: "technical",
        title: "Build de produção validado",
        description:
          "A integração do Clan Games Intelligence, lifecycle, finalização e ajustes responsivos foi validada com sucesso no build de produção.",
      },
    ],
  },

  {
    version: "0.9.2",
    title: "Event Intelligence & Raid Weekend",
    date: "2026-08-26",
    current: false,
    summary:
      "Criação da primeira camada de Event Intelligence do Kings of Doom Command Center, com página global de Eventos, visão consolidada de Raid Weekend, métricas comparativas, histórico persistido e ranking completo dos participantes por clã.",
    changes: [
      {
        type: "feature",
        title: "Event Intelligence",
        description:
          "Foi criada uma nova área global de Eventos para consolidar atividades periódicas do clã fora das modalidades tradicionais de Guerra e CWL.",
      },
      {
        type: "feature",
        title: "Raid Weekend global",
        description:
          "A página de Eventos passou a apresentar o Raid Weekend mais recente com Capital Gold, ataques, raids concluídos, distritos destruídos e quantidade de participantes.",
      },
      {
        type: "feature",
        title: "Ranking de participantes",
        description:
          "Foi implementado um ranking dos participantes do Raid Weekend ordenado por Capital Gold saqueado, com ataques utilizados, limite total e média de loot por ataque.",
      },
      {
        type: "feature",
        title: "Ranking completo",
        description:
          "Foi criada uma página dedicada ao ranking completo do Raid Weekend, com visualização compacta e adequada para dezenas de participantes.",
      },
      {
        type: "feature",
        title: "Histórico comparativo de Raid Weekend",
        description:
          "Os eventos arquivados passaram a ser comparados entre si, exibindo variação de Capital Gold, ataques, raids concluídos e loot médio por ataque.",
      },
      {
        type: "technical",
        title: "Raid History Service",
        description:
          "Foi criada uma camada de leitura baseada exclusivamente no histórico persistido em SQLite, permitindo exibir eventos anteriores sem depender da disponibilidade atual da Clash API.",
      },
      {
        type: "improvement",
        title: "Navegação contextual de Eventos",
        description:
          "Eventos foi adicionado à navegação principal e ao seletor contextual de clãs, preservando o módulo ao alternar entre K.O.D. e K.O.D.rec.",
      },
      {
        type: "technical",
        title: "Endpoint de diagnóstico do Raid History",
        description:
          "Foi criado um endpoint interno para validar a leitura do Raid Archive e o carregamento dos participantes persistidos.",
      },
    ],
  },

  {
    version: "0.9.1",
    title: "Player History & Raid Archive",
    date: "2026-08-24",
    current: false,
    summary:
      "Expansão do Player Intelligence com histórico individual persistente de guerras e CWL, atualização ofensiva durante guerras em andamento, reconciliação automática de resultados, integração de battle logs reais da Liga de Troféus e criação da fundação persistente para Raid Weekends e contribuições da Capital do Clã.",

    changes: [
      {
        type: "feature",
        title: "Histórico individual de guerras",
        description:
          "O perfil individual passou a apresentar participações em guerras, ataques realizados, estrelas, média de estrelas, destruição média, triples, taxa de triples e distribuição dos resultados ofensivos.",
      },
      {
        type: "feature",
        title: "Atualização durante guerras em andamento",
        description:
          "Ataques realizados durante uma guerra passam a ser incorporados ao Player Intelligence assim que são capturados pelo War Monitor, sem necessidade de aguardar o encerramento do confronto.",
      },
      {
        type: "feature",
        title: "Guerras recentes no perfil",
        description:
          "O perfil individual passou a apresentar os confrontos mais recentes do jogador, incluindo adversário, ataques realizados, estrelas, destruição e quantidade de triples.",
      },
      {
        type: "technical",
        title: "Reconciliação automática de guerras",
        description:
          "Foi criada uma camada de reconciliação que utiliza o War Log oficial para atualizar guerras anteriormente persistidas como ongoing após seu encerramento.",
      },
      {
        type: "technical",
        title: "War Monitor automático",
        description:
          "O monitor de guerras passou a executar automaticamente em produção, mantendo snapshots, ataques e resultados históricos atualizados nos clãs monitorados.",
      },
      {
        type: "feature",
        title: "Histórico individual de CWL",
        description:
          "Foi implementada a reconstrução histórica da participação de cada jogador nas temporadas persistidas da CWL, incluindo guerras, rodadas, ataques, estrelas, destruição e triple rate.",
      },
      {
        type: "feature",
        title: "Painel de CWL no Player Intelligence",
        description:
          "O perfil individual recebeu um painel dedicado à CWL com temporadas participadas, guerras, ataques, estrelas, médias, distribuição de resultados e rodadas recentes.",
      },
      {
        type: "technical",
        title: "Identificação contextual de adversários da CWL",
        description:
          "A leitura histórica passou a determinar corretamente o adversário do jogador independentemente do lado em que o participante foi armazenado no payload da guerra.",
      },
      {
        type: "feature",
        title: "Battle Log real da Liga de Troféus",
        description:
          "A Liga de Troféus passou a utilizar registros reais de ataques e defesas, incluindo troféus, estrelas, percentual de destruição e separação explícita entre resultados ofensivos e defensivos.",
      },
      {
        type: "improvement",
        title: "Nova linguagem visual da Liga de Troféus",
        description:
          "Os cards de ataques e defesas foram refinados com contornos neutros, destaque para ataques máximos e diferenciação visual de defesas totalmente comprometidas ou perfeitamente defendidas.",
      },
      {
        type: "feature",
        title: "Raid Weekend Archive",
        description:
          "Foi criada a fundação persistente dos Raid Weekends, armazenando eventos e participações individuais dos jogadores em SQLite.",
      },
      {
        type: "technical",
        title: "Raid Weekend Collector",
        description:
          "Foi implementado um coletor multi-clã capaz de recuperar os Raid Weekends recentes de K.O.D. e K.O.D.rec e persistir os dados através de UPSERT.",
      },
      {
        type: "technical",
        title: "Persistência individual de Raid Weekend",
        description:
          "Cada participação passa a preservar playerTag, nome, ataques utilizados, limite de ataques, ataques bônus e Capital Gold saqueado.",
      },
      {
        type: "technical",
        title: "Gateway privado de Raid Weekend",
        description:
          "Foi criada uma rota privada para consultar Capital Raid Seasons através da VPS, mantendo o token da Clash API exclusivamente no servidor.",
      },
      {
        type: "technical",
        title: "Fundação para Capital Contributions",
        description:
          "O tipo de jogador passou a reconhecer clanCapitalContributions, preparando a futura coleta de snapshots para calcular quanto cada jogador investiu na Capital do Clã ao longo de cada período.",
      },
    ],
  },

  {
    version: "0.9.0",
    title: "Trophy League & Season Intelligence",
    date: "2026-08-23",
    current: false,
    summary:
      "Expansão do Player Intelligence com a integração da Liga de Troféus ao perfil individual, adicionando cálculo validado da contribuição para a pontuação do clã, snapshots persistidos, histórico por temporada, reconstrução de movimentações observadas, inferência experimental de estrelas e uma nova interface responsiva para acompanhamento do desempenho ranqueado.",

    changes: [
      {
        type: "feature",
        title: "Liga de Troféus no perfil individual",
        description:
          "O perfil individual passou a apresentar a liga atual do jogador, pontuação observada da temporada, peso-base da liga, contribuição estimada para a pontuação do clã e melhor marca histórica.",
      },
      {
        type: "feature",
        title: "Contribuição individual para o Clan Score",
        description:
          "Foi implementado o cálculo do peso individual utilizado na composição da pontuação do clã, considerando a posição estrutural do jogador na Liga de Troféus e as regras observadas no sistema ranqueado.",
      },
      {
        type: "technical",
        title: "Validação da regra Top 30 do Clan Score",
        description:
          "A composição da pontuação oficial do clã foi auditada e reproduzida através da soma das 30 maiores contribuições individuais, com correspondência exata aos valores retornados pela Clash API para K.O.D. e K.O.D.rec.",
      },
      {
        type: "technical",
        title: "Auditoria automática do Clan Score",
        description:
          "Foi criado um mecanismo interno de auditoria capaz de comparar a pontuação calculada pelo Command Center com o clanPoints oficial retornado pela Clash API, incluindo diferença e status de correspondência.",
      },
      {
        type: "feature",
        title: "Snapshots da Liga de Troféus",
        description:
          "Foi criada uma estrutura persistente em SQLite para registrar snapshots do estado ranqueado dos jogadores e construir progressivamente um histórico próprio da Liga de Troféus.",
      },
      {
        type: "technical",
        title: "Coleta dos membros dos clãs monitorados",
        description:
          "O coletor da Liga de Troféus passou a processar os membros de K.O.D. e K.O.D.rec, associando cada snapshot ao clã monitorado e preservando os dados necessários para análises posteriores.",
      },
      {
        type: "technical",
        title: "Deduplicação de snapshots",
        description:
          "A persistência passou a distinguir jogadores alterados de jogadores sem mudanças relevantes, evitando a criação desnecessária de snapshots idênticos durante novas coletas.",
      },
      {
        type: "feature",
        title: "Histórico observado do jogador",
        description:
          "Foi implementada a reconstrução cronológica das movimentações do jogador a partir dos snapshots persistidos, permitindo acompanhar pontuação inicial, pontuação atual, variação observada e evolução ao longo das capturas.",
      },
      {
        type: "feature",
        title: "Histórico separado por temporada",
        description:
          "Os snapshots passaram a ser organizados por leagueSeasonId, criando a fundação para consultar temporadas atuais e históricas individualmente no Player Intelligence.",
      },
      {
        type: "feature",
        title: "Registro da temporada",
        description:
          "Foi criada uma nova área visual no perfil para apresentar os movimentos reconstruídos da temporada através das categorias Observados, Ataques e Defesas.",
      },
      {
        type: "technical",
        title: "Classificação de movimentos observados",
        description:
          "Foi criada uma camada de interpretação para classificar variações entre snapshots sem transformar inferências em dados confirmados, distinguindo movimentos possíveis, períodos sem alteração e intervalos agregados.",
      },
      {
        type: "technical",
        title: "Tratamento de movimentos agregados",
        description:
          "Variações incompatíveis com o limite de uma única batalha passaram a ser identificadas como movimentos agregados, preservando a integridade da análise quando múltiplos eventos ocorrerem entre duas capturas.",
      },
      {
        type: "feature",
        title: "Inferência experimental de estrelas",
        description:
          "Foi implementada uma regra empírica inicial para estimar estrelas a partir dos pontos observados em uma batalha, incluindo suporte a resultados de zero estrela e mantendo a classificação explicitamente sujeita a refinamentos com novos dados reais.",
      },
      {
        type: "technical",
        title: "Fundação para interpretação defensiva",
        description:
          "A lógica de batalha passou a considerar a relação entre os pontos preservados pelo defensor e os pontos obtidos pelo atacante, preparando a reconstrução visual futura dos resultados defensivos.",
      },
      {
        type: "improvement",
        title: "Interface compacta do registro da temporada",
        description:
          "Os resultados observados passaram a utilizar cards menores e uma grade de alta densidade, permitindo acomodar vários movimentos simultaneamente e reduzindo a necessidade de rolagem vertical.",
      },
      {
        type: "improvement",
        title: "Navegação entre Observados, Ataques e Defesas",
        description:
          "O registro da temporada recebeu navegação dedicada entre movimentos observados, ataques e defesas, preparando a interface para temporadas com grandes quantidades de batalhas.",
      },
      {
        type: "improvement",
        title: "Centralização dos indicadores da temporada",
        description:
          "Os indicadores de Ataques, Defesas e Observados foram reorganizados e centralizados para melhorar equilíbrio visual e leitura em dispositivos móveis.",
      },
      {
        type: "improvement",
        title: "Navegação responsiva do Arsenal",
        description:
          "O menu de categorias do Arsenal deixou de utilizar rolagem horizontal no mobile e passou a organizar Heróis, Equipamentos, Tropas, Feitiços, Cerco e Pets em uma grade centralizada de duas linhas.",
      },
      {
        type: "improvement",
        title: "Densidade visual do perfil",
        description:
          "O painel ranqueado e seus elementos internos foram compactados para reduzir espaços vazios, melhorar a utilização da área disponível e evitar crescimento excessivo da página conforme o histórico da temporada aumentar.",
      },
      {
        type: "technical",
        title: "Investigação do battle log da Ranked League",
        description:
          "Foram investigadas rotas potenciais da Clash API para obtenção do histórico individual de batalhas da Liga de Troféus. Como nenhum endpoint público válido foi identificado, o Command Center passou a utilizar snapshots próprios como fundação para reconstrução histórica.",
      },
      {
        type: "technical",
        title: "Build de produção validado",
        description:
          "A integração da Liga de Troféus, histórico de temporadas, inferências e ajustes responsivos do perfil foi validada com sucesso no build de produção do Next.js 16.2.11 utilizando Turbopack.",
      },
    ],
  },

  {
    version: "0.8.9",
    title: "Player Army & Pets",
    date: "2026-08-19",
    current: false,
    summary:
      "Expansão do perfil individual do jogador com a integração completa do Exército da Vila Principal, adicionando tropas, feitiços, Máquinas de Cerco e Pets com assets locais, níveis atuais, identificação visual de nível máximo e experiência responsiva.",

    changes: [
      {
        type: "feature",
        title: "Tropas da Vila Principal",
        description:
          "O perfil individual passou a apresentar as tropas da Vila Principal retornadas pela Player API, com seus níveis atuais e assets visuais próprios.",
      },
      {
        type: "feature",
        title: "Feitiços",
        description:
          "Foi adicionada uma seção dedicada aos feitiços da Vila Principal, apresentando níveis atuais e representação visual individual de cada feitiço.",
      },
      {
        type: "feature",
        title: "Máquinas de Cerco",
        description:
          "O perfil passou a exibir as Máquinas de Cerco desbloqueadas pelo jogador, separadas das tropas normais e apresentadas em uma seção própria.",
      },
      {
        type: "feature",
        title: "Pets",
        description:
          "Foi criada uma seção dedicada aos Pets do jogador, exibindo os níveis atuais dos 12 Pets retornados pela Player API.",
      },
      {
        type: "feature",
        title: "Assets visuais do Exército",
        description:
          "Foram adicionados catálogos locais para tropas, feitiços, Máquinas de Cerco e Pets, utilizando assets obtidos e organizados a partir do Fan Kit oficial.",
      },
      {
        type: "improvement",
        title: "Indicador visual de nível máximo",
        description:
          "Tropas, feitiços, Máquinas de Cerco e Pets passaram a utilizar o mesmo padrão visual do perfil, destacando o nível máximo através do contorno aplicado diretamente ao número.",
      },
      {
        type: "improvement",
        title: "Identidade visual por categoria",
        description:
          "As novas seções receberam tratamentos visuais próprios, preservando uma linguagem consistente entre Exército, Equipamentos e Heróis.",
      },
      {
        type: "improvement",
        title: "Experiência responsiva do Exército",
        description:
          "As grades de tropas, feitiços, Máquinas de Cerco e Pets foram adaptadas para desktop e dispositivos móveis, mantendo densidade, legibilidade e áreas adequadas para toque.",
      },
      {
        type: "technical",
        title: "Separação das categorias da Player API",
        description:
          "Foi implementada uma separação explícita dos dados retornados em player.troops para distinguir tropas normais, Máquinas de Cerco, Pets, supertropas e unidades de outras vilas.",
      },
      {
        type: "technical",
        title: "Exportadores de assets do Fan Kit",
        description:
          "Foram criadas ferramentas internas para localizar, selecionar e exportar assets de tropas, feitiços, Máquinas de Cerco e Pets para a biblioteca pública do projeto.",
      },
      {
        type: "technical",
        title: "Catálogo centralizado do Exército",
        description:
          "Os novos assets passaram a ser centralizados em config/assets.ts, permitindo que os componentes visuais utilizem um mapeamento único entre os nomes da Clash API e os arquivos locais.",
      },
      {
        type: "technical",
        title: "Componentes reutilizáveis do perfil",
        description:
          "Foram criados componentes dedicados para Tropas, Feitiços, Máquinas de Cerco e Pets, mantendo a mesma arquitetura visual e comportamental das demais áreas do perfil.",
      },
      {
        type: "technical",
        title: "Fallback seguro de assets",
        description:
          "A interface permanece funcional mesmo quando um asset visual ainda não estiver disponível ou precisar de revisão, impedindo que novos conteúdos retornados pela API quebrem o perfil.",
      },
      {
        type: "improvement",
        title: "Fundação visual do Exército concluída",
        description:
          "O perfil individual passou a oferecer uma visão ampla do estado atual do exército do jogador, preparando a próxima etapa do Player Intelligence.",
      },
      {
        type: "technical",
        title: "Build de produção validado",
        description:
          "A integração das novas categorias do perfil foi validada com sucesso no build de produção do Next.js 16.2.11 utilizando Turbopack.",
      },
    ],
  },

  {
    version: "0.8.8",
    title: "Player Profiles & Hero Equipment",
    date: "2026-08-18",
    current: false,
    summary:
      "Início dos perfis individuais de jogadores e da fundação visual do Player Intelligence, com navegação a partir do módulo de Membros, dados reais da Player API, heróis e catálogo completo de equipamentos com assets locais, níveis, raridades e experiência responsiva.",

    changes: [
      {
        type: "feature",
        title: "Perfil individual do jogador",
        description:
          "Cada membro passou a possuir uma página individual acessível diretamente pelo módulo de Membros através de uma rota dinâmica baseada no clã e na tag do jogador.",
      },
      {
        type: "feature",
        title: "Dados individuais da Player API",
        description:
          "O perfil passou a utilizar os dados reais do jogador para apresentar informações como Centro de Vila, experiência, troféus, liga, doações e estrelas de guerra.",
      },
      {
        type: "feature",
        title: "Heróis do jogador",
        description:
          "Criação de uma área visual dedicada aos heróis desbloqueados, apresentando seus níveis atuais e assets próprios.",
      },
      {
        type: "feature",
        title: "Equipamentos de Herói",
        description:
          "O perfil passou a apresentar os equipamentos de herói desbloqueados pelo jogador e seus respectivos níveis atuais.",
      },
      {
        type: "feature",
        title: "Assets oficiais dos equipamentos",
        description:
          "Foi criado um catálogo local de imagens dos equipamentos utilizando assets obtidos do Fan Kit oficial e organizados para reutilização pela aplicação.",
      },
      {
        type: "improvement",
        title: "Raridade dos equipamentos",
        description:
          "Os cards passaram a diferenciar visualmente equipamentos comuns e épicos através de fundos, bordas e tonalidades específicas para cada raridade.",
      },
      {
        type: "improvement",
        title: "Indicador visual de nível máximo",
        description:
          "A antiga indicação textual de MAX foi substituída por um contorno visual aplicado diretamente ao nível numérico do equipamento, reduzindo ruído e aproximando a interface da linguagem visual do jogo.",
      },
      {
        type: "improvement",
        title: "Experiência responsiva dos equipamentos",
        description:
          "A grade de equipamentos foi adaptada para desktop e dispositivos móveis, mantendo densidade de informação, legibilidade e identificação rápida dos níveis.",
      },
      {
        type: "fix",
        title: "Asset da Lança-Foguetes",
        description:
          "O asset incorreto da Lança-Foguetes foi substituído pela representação visual correspondente ao equipamento utilizado no jogo.",
      },
      {
        type: "feature",
        title: "Baralho Vingativo",
        description:
          "O novo equipamento Baralho Vingativo foi integrado ao catálogo visual e passou a ser apresentado corretamente quando retornado pela Player API.",
      },
      {
        type: "technical",
        title: "Catálogo centralizado de equipamentos",
        description:
          "Foi criada uma camada de mapeamento entre os nomes retornados pela Clash API e os assets locais utilizados pela interface.",
      },
      {
        type: "technical",
        title: "Fallback de assets",
        description:
          "Equipamentos sem imagem correspondente permanecem renderizáveis através de um fallback seguro, evitando quebra da página quando novos equipamentos forem adicionados pela API.",
      },
      {
        type: "technical",
        title: "Fundação do Player Intelligence",
        description:
          "A arquitetura do perfil individual foi preparada para receber tropas, feitiços, máquinas de cerco, pets, conquistas e posteriormente o histórico persistido de guerras e CWL.",
      },
      {
        type: "technical",
        title: "Build de produção validado",
        description:
          "A nova estrutura dos perfis, heróis, assets e equipamentos foi validada com sucesso no build de produção do Next.js 16.2.11 utilizando Turbopack.",
      },
    ],
  },

  {
    version: "0.8.7",
    title: "Members Module & Development Gateway",
    date: "2026-08-16",
    current: false,
    summary:
      "Criação do módulo dedicado de Membros e conclusão do gateway privado de desenvolvimento, permitindo navegar entre os clãs preservando o contexto e utilizar dados reais da Clash API no ambiente local sem depender do IP residencial.",

    changes: [
      {
        type: "feature",
        title: "Página dedicada de Membros",
        description:
          "A lista completa de jogadores deixou de ocupar o Dashboard principal e passou a possuir um módulo próprio para cada clã.",
      },
      {
        type: "feature",
        title: "Membros por clã",
        description:
          "Criação das rotas dedicadas /members/kod e /members/kod-rec, permitindo consultar independentemente a formação atual de cada clã.",
      },
      {
        type: "improvement",
        title: "Dashboard mais enxuto",
        description:
          "A listagem completa de membros foi removida da página principal, reduzindo o comprimento do painel e preparando espaço para futuros resumos e indicadores estratégicos.",
      },
      {
        type: "technical",
        title: "Service reutilizável de membros",
        description:
          "Criação de uma camada dedicada para enriquecer os membros do clã com dados individuais da Player API, mantendo falhas isoladas por jogador.",
      },
      {
        type: "technical",
        title: "Gateway privado para dados de clã",
        description:
          "O ambiente local passou a consultar os dados dos clãs através da VPS, impedindo que alterações no IP residencial interrompam o desenvolvimento.",
      },
      {
        type: "technical",
        title: "Gateway privado para jogadores",
        description:
          "As consultas individuais da Player API em desenvolvimento passaram a ser encaminhadas pela VPS utilizando autenticação privada.",
      },
      {
        type: "technical",
        title: "Gateway unificado de desenvolvimento",
        description:
          "Clãs, jogadores, guerra atual e histórico de guerras agora utilizam a VPS como ponto autorizado de acesso à Clash API durante o desenvolvimento local.",
      },
      {
        type: "technical",
        title: "Configuração explícita de ambiente",
        description:
          "A decisão de utilizar o gateway deixou de depender de NODE_ENV e passou a utilizar KOD_USE_DEV_PROXY, permitindo que builds locais também utilizem corretamente a infraestrutura da VPS.",
      },
      {
        type: "improvement",
        title: "Navegação contextual entre clãs",
        description:
          "O seletor de clãs passou a preservar o módulo atual ao alternar entre K.O.D. e K.O.D.rec em Painel, Guerra, CWL e Membros.",
      },
      {
        type: "improvement",
        title: "Interface dedicada de formação",
        description:
          "A página de Membros recebeu cabeçalho próprio, identificação da formação atual e contagem de jogadores sem repetir títulos desnecessariamente.",
      },
      {
        type: "improvement",
        title: "Fundação para perfis individuais",
        description:
          "A nova arquitetura prepara o módulo para futuras páginas individuais de jogadores, histórico de desempenho, guerras, CWL, Raids e Jogos do Clã.",
      },
    ],
  },
  {
    version: "0.8.6",
    title: "War Historical Archive & Navigation",
    date: "2026-08-15",
    current: false,
    summary:
      "Introdução da infraestrutura persistente para histórico de guerras normais, com arquivamento automático de K.O.D. e K.O.D.rec, histórico compacto e navegação para o detalhamento completo de confrontos encerrados.",

    changes: [
      {
        type: "feature",
        title: "Histórico persistente de guerras",
        description:
          "Criação da infraestrutura SQLite para preservar guerras normais, participantes e ataques, permitindo análises históricas independentes da disponibilidade posterior da API oficial.",
      },
      {
        type: "feature",
        title: "Arquivamento multi-clã",
        description:
          "Implementação do arquivamento das guerras normais de K.O.D. e K.O.D.rec através da mesma rotina administrativa, mantendo históricos independentes para cada clã.",
      },
      {
        type: "technical",
        title: "Captura automática a cada 5 minutos",
        description:
          "Configuração do servidor para atualizar automaticamente o histórico das guerras normais a cada cinco minutos, preservando a evolução dos confrontos em andamento.",
      },
      {
        type: "technical",
        title: "Persistência idempotente",
        description:
          "Criação de uma warKey determinística para identificar cada confronto e utilização de UPSERT para impedir duplicações entre snapshots sucessivos.",
      },
      {
        type: "feature",
        title: "Persistência de membros e ataques",
        description:
          "Registro histórico dos participantes, atacante, defensor, Centros de Vila, estrelas, destruição, ordem e duração dos ataques realizados.",
      },
      {
        type: "feature",
        title: "Guerras recentes",
        description:
          "Nova visualização compacta do histórico na Sala de Guerra, exibindo somente confrontos encerrados e diferenciando visualmente vitórias, derrotas e empates.",
      },
      {
        type: "feature",
        title: "Detalhamento completo da guerra",
        description:
          "Criação de uma rota dedicada para abrir guerras arquivadas e consultar o confronto completo sem depender da disponibilidade atual da Clash API.",
      },
      {
        type: "feature",
        title: "Mapa histórico da guerra",
        description:
          "Reutilização do mapa comparativo da Sala de Guerra para reconstruir posições, participantes e resultados defensivos a partir do snapshot histórico.",
      },
      {
        type: "improvement",
        title: "Navegação progressiva",
        description:
          "Reorganização da experiência com resumo primeiro e detalhamento sob demanda, reduzindo a quantidade de conteúdo exibido simultaneamente.",
      },
      {
        type: "improvement",
        title: "Subnavegação interna",
        description:
          "Criação de navegação interna entre Resumo, Mapa e Ataques não utilizados na página histórica, evitando páginas excessivamente longas.",
      },
      {
        type: "improvement",
        title: "Experiência responsiva",
        description:
          "Histórico e páginas de detalhamento adaptados para desktop e dispositivos móveis, com botões adequados para toque e conteúdo pesado exibido somente quando solicitado.",
      },
      {
        type: "technical",
        title: "Base para War Intelligence",
        description:
          "Separação dos dados históricos em estruturas próprias para guerras, membros e ataques, criando a base para métricas individuais, rankings e inteligência estratégica nas próximas versões.",
      },
    ],
  },
  {
    version: "0.8.5",
    title: "CWL Season Pass Ceremony",
    date: "2026-08-12",

    summary:
      "Conclusão do fluxo completo do Passe de Temporada da CWL, consolidando persistência em SQLite, orquestração server-side, congelamento transacional dos elegíveis, sorteio oficial protegido, API pública segura e a cerimônia cinematográfica integrada ao vencedor persistido.",

    current: false,

    changes: [
      {
        type: "feature",
        title: "Cerimônia cinematográfica do Passe",
        description:
          "Foi concluída a experiência visual oficial do sorteio do Passe de Temporada, transformando a revelação do vencedor em uma sequência animada integrada ao evento real da CWL.",
      },
      {
        type: "feature",
        title: "Contagem regressiva 3–2–1",
        description:
          "A cerimônia recebeu uma abertura sincronizada com contagem regressiva antes do início da sequência de seleção dos participantes.",
      },
      {
        type: "feature",
        title: "Rotação dos participantes",
        description:
          "Os jogadores elegíveis passam por uma sequência visual de rotação com desaceleração progressiva até o travamento no vencedor oficial.",
      },
      {
        type: "feature",
        title: "Lock do vencedor oficial",
        description:
          "A animação finaliza obrigatoriamente no jogador previamente sorteado e persistido pelo servidor, eliminando qualquer possibilidade de o frontend determinar ou alterar o resultado.",
      },
      {
        type: "feature",
        title: "Entrega visual do Passe",
        description:
          "O Passe de Temporada foi incorporado à cerimônia com entrada animada, destaque luminoso e transição contínua para o jogador vencedor.",
      },
      {
        type: "feature",
        title: "Impacto e celebração",
        description:
          "A revelação recebeu efeitos de impacto, halo, partículas e iluminação para reforçar visualmente o momento oficial da premiação.",
      },
      {
        type: "feature",
        title: "Resultado integrado à cerimônia",
        description:
          "A sequência cinematográfica passa naturalmente para o estado final do evento, apresentando o vencedor oficial e suas métricas de desempenho na CWL.",
      },
      {
        type: "improvement",
        title: "Cerimônia responsiva",
        description:
          "A experiência foi adaptada para desktop e dispositivos móveis, incluindo telas estreitas próximas de 320 pixels, preservando legibilidade e composição visual.",
      },
      {
        type: "improvement",
        title: "Nome do jogador adaptativo",
        description:
          "O nome exibido durante a cerimônia recebeu dimensionamento e tratamento responsivos para acomodar jogadores com nomes de diferentes comprimentos sem quebrar o layout.",
      },
      {
        type: "improvement",
        title: "Transições contínuas",
        description:
          "As etapas anteriormente isoladas foram refinadas para formar uma única experiência de revelação, reduzindo cortes visuais entre seleção, entrega, impacto e resultado.",
      },
      {
        type: "technical",
        title: "Fundação persistente da CWL com SQLite",
        description:
          "A infraestrutura do evento da CWL passou a contar com banco SQLite nativo no backend, criando uma base persistente para manter o estado do Passe de Temporada independentemente do ciclo de renderização do frontend.",
      },
      {
        type: "technical",
        title: "Configuração central do banco de dados",
        description:
          "Foi criada uma instância centralizada do SQLite com configurações de integridade e concorrência, incluindo foreign keys e journal mode WAL para dar suporte seguro às operações persistentes do evento.",
      },
      {
        type: "technical",
        title: "Persistência do ciclo do Passe da CWL",
        description:
          "O banco passou a armazenar o evento por temporada e clã, incluindo status, horário oficial do sorteio, horário de revelação, vencedor, momento do sorteio e momento da revelação.",
      },
      {
        type: "technical",
        title: "Persistência dos jogadores elegíveis",
        description:
          "A fotografia definitiva dos participantes elegíveis passou a ser gravada no SQLite com tag, nome, guerras disputadas, ataques utilizados e disponíveis, estrelas e destruição.",
      },
      {
        type: "technical",
        title: "Congelamento transacional dos participantes",
        description:
          "A substituição da lista de elegíveis é executada dentro de uma transação, garantindo que a fotografia oficial do sorteio seja persistida integralmente ou revertida em caso de falha.",
      },
      {
        type: "technical",
        title: "Repository dedicado ao Passe",
        description:
          "A camada season-pass.repository.ts centraliza criação e consulta de eventos, leitura e congelamento de elegíveis, gravação do vencedor e confirmação da revelação.",
      },
      {
        type: "technical",
        title: "Orquestração server-side do evento",
        description:
          "O season-pass.service.ts passou a controlar o ciclo tracking, scheduled, revealing e revealed, utilizando os dados da CWL para calcular elegibilidade, preparar o evento e liberar o resultado no momento correto.",
      },
      {
        type: "technical",
        title: "Sorteio criptograficamente seguro no servidor",
        description:
          "A escolha oficial do vencedor utiliza randomInt de node:crypto exclusivamente no backend, removendo a responsabilidade de sorteio do navegador.",
      },
      {
        type: "technical",
        title: "Proteção atômica contra sorteio duplicado",
        description:
          "A gravação do vencedor só é aceita enquanto o evento permanece com status scheduled; após a primeira atualização, novas tentativas não conseguem substituir o resultado persistido.",
      },
      {
        type: "technical",
        title: "Separação entre sorteio e revelação",
        description:
          "O backend mantém drawnAt e revealAt como momentos distintos, permitindo sortear e persistir o vencedor antes da apresentação pública sem expor antecipadamente sua identidade.",
      },
      {
        type: "technical",
        title: "API pública protegida do Passe",
        description:
          "A rota /api/season-pass consulta o estado da CWL e devolve ao frontend somente o contrato público do evento, sem revelar o vencedor antes do horário autorizado.",
      },
      {
        type: "technical",
        title: "Sincronização automática do estado público",
        description:
          "O frontend consulta periodicamente a API do Passe para acompanhar as transições do evento sem recarregamento manual, mantendo diferentes navegadores alinhados ao estado persistido no servidor.",
      },
      {
        type: "technical",
        title: "Integração com o vencedor persistido",
        description:
          "O CwlSeasonPassCeremony foi conectado ao estado oficial do evento, consumindo exclusivamente o vencedor autorizado pelo backend no momento de revelação.",
      },
      {
        type: "technical",
        title: "Remoção do sorteio client-side",
        description:
          "A lógica de escolha aleatória no navegador foi removida; o frontend deixou de utilizar Math.random() para definir o vencedor e passou a atuar somente como camada de apresentação.",
      },
      {
        type: "technical",
        title: "Substituição da simulação do Passe",
        description:
          "A antiga experiência CwlSeasonPassSimulation foi retirada do fluxo principal e substituída pela cerimônia conectada ao evento real.",
      },
      {
        type: "fix",
        title: "Conflito de declaração do vencedor",
        description:
          "Foi corrigida a declaração duplicada de winner no componente da cerimônia, eliminando o erro de compilação identificado pelo Turbopack.",
      },
      {
        type: "technical",
        title: "Build de produção validado",
        description:
          "A integração final da cerimônia foi validada com sucesso no build de produção do Next.js 16.2.11 utilizando Turbopack.",
      },
    ],
  },

  {
    version: "0.8.4",
    title: "CWL Historical Archive & Infrastructure",
    date: "2026-08-11",
    current: false,
    summary:
      "Construção da infraestrutura histórica da CWL, com persistência completa das temporadas em SQLite, auditoria de integridade, backup consistente e preparação da base de dados para futuras análises de desempenho e inteligência estratégica.",

    changes: [
      {
        type: "feature",
        title: "Arquivo histórico da CWL",
        description:
          "Criação da estrutura histórica em SQLite para preservar temporadas completas da Clash War League independentemente da disponibilidade futura dos dados na API oficial.",
      },
      {
        type: "feature",
        title: "Persistência completa das temporadas",
        description:
          "Arquivamento independente por temporada dos oito clãs participantes, sete rodadas, guerras do grupo, participações individuais e ataques realizados.",
      },
      {
        type: "technical",
        title: "Persistência detalhada dos ataques",
        description:
          "Registro de atacante, defensor, Centro de Vila de ambos os jogadores, estrelas, percentual de destruição e ordem de cada ataque realizado durante a CWL.",
      },
      {
        type: "technical",
        title: "Atualização idempotente",
        description:
          "Implementação de UPSERT para permitir snapshots incrementais e atualização segura de temporadas e guerras já conhecidas sem duplicação de registros.",
      },
      {
        type: "feature",
        title: "Endpoint administrativo de arquivamento",
        description:
          "Criação de endpoint administrativo para execução manual do processo de atualização do arquivo histórico da CWL.",
      },
      {
        type: "technical",
        title: "Auditoria automática de integridade",
        description:
          "Validação da estrutura das temporadas arquivadas, incluindo participantes, atacante, defensor, Centros de Vila, ordem dos ataques e consistência dos dados preservados.",
      },
      {
        type: "feature",
        title: "Métricas históricas iniciais",
        description:
          "Implementação da distribuição de ataques por 0, 1, 2 e 3 estrelas, cálculo da taxa de triplas do clã monitorado e identificação de jogadores que deixaram ataques.",
      },
      {
        type: "technical",
        title: "Backup consistente do SQLite",
        description:
          "Criação de backup físico compatível com WAL mode, validação por PRAGMA integrity_check e reabertura isolada do banco de backup para confirmação da integridade dos dados.",
      },
      {
        type: "technical",
        title: "Primeiro snapshot histórico protegido",
        description:
          "Preservação da CWL de Agosto de 2026 como primeiro conjunto histórico da plataforma, criando a base para análises futuras entre temporadas.",
      },
      {
        type: "technical",
        title: "Infraestrutura de produção com PM2",
        description:
          "Configuração do PM2 para gerenciamento do processo, persistência com pm2 save, inicialização automática via systemd e recuperação da aplicação com pm2 resurrect.",
      },
      {
        type: "improvement",
        title: "Base para inteligência histórica",
        description:
          "Estruturação dos dados necessários para futuras análises individuais, comparativos entre temporadas, índices de consistência, rankings e modelos de inteligência estratégica.",
      },
    ],
  },

  {
    version: "0.8.3",
    title: "CWL Season Pass Event",
    date: "2026-08-08",

    summary:
      "A experiência da Clash War League foi ampliada com uma visão consolidada da temporada e a fundação completa do evento automático do Passe de Temporada, incluindo elegibilidade dinâmica, persistência em SQLite, agendamento do sorteio, proteção do vencedor e uma interface preparada para acompanhar todo o evento em tempo real.",

    changes: [
      {
        type: "feature",
        title: "Classificação geral da temporada",
        description:
          "O ranking da CWL passou a consolidar automaticamente o desempenho dos clãs ao longo das rodadas, considerando estrelas conquistadas, bônus oficiais por vitória e destruição acumulada.",
      },

      {
        type: "feature",
        title: "Zonas de promoção e rebaixamento",
        description:
          "A classificação passou a identificar visualmente os clãs posicionados nas zonas de promoção, permanência e rebaixamento de acordo com a liga atual.",
      },

      {
        type: "feature",
        title: "Visão geral das rodadas",
        description:
          "Foi adicionada uma visão consolidada da temporada mostrando os confrontos de cada rodada e suas respectivas pontuações sem substituir a navegação detalhada já existente.",
      },

      {
        type: "feature",
        title: "Resultado visual dos confrontos",
        description:
          "As pontuações das rodadas passaram a utilizar indicadores visuais para diferenciar vitória, derrota, empate, guerra em andamento e preparação.",
      },

      {
        type: "feature",
        title: "Elegibilidade automática ao Passe",
        description:
          "Foi implementada a regra de elegibilidade do Passe de Temporada, exigindo participação mínima em três guerras, utilização de todos os ataques disponíveis e desempenho perfeito de três estrelas e 100% de destruição em cada participação válida.",
      },

      {
        type: "feature",
        title: "Evento automático do Passe de Temporada",
        description:
          "Foi criada a máquina de estados do evento com acompanhamento da elegibilidade durante a CWL, agendamento após o encerramento, fase de revelação e publicação permanente do vencedor.",
      },

      {
        type: "feature",
        title: "Sorteio agendado em horário oficial",
        description:
          "Após o encerramento da CWL, o evento é preparado automaticamente para o meio-dia do dia seguinte utilizando o fuso horário oficial de Brasília.",
      },

      {
        type: "feature",
        title: "Lista definitiva de participantes",
        description:
          "Ao término da temporada, os jogadores elegíveis são congelados em uma fotografia persistente, impedindo que alterações posteriores nos dados da Clash API modifiquem os participantes do sorteio.",
      },

      {
        type: "feature",
        title: "Sorteio único e persistente",
        description:
          "O vencedor passa a ser selecionado exclusivamente no servidor e armazenado de forma persistente, com proteção contra múltiplos sorteios ou substituição acidental do resultado.",
      },

      {
        type: "feature",
        title: "API pública do evento",
        description:
          "Foi criada uma rota interna dedicada ao Passe de Temporada para fornecer ao frontend somente o estado público do evento, mantendo o vencedor oculto até o momento oficial da revelação.",
      },

      {
        type: "feature",
        title: "Interface do evento do Passe",
        description:
          "Foi criado o CwlSeasonPassEvent com suporte aos estados tracking, scheduled, revealing e revealed, preparando a experiência completa desde a classificação dos participantes até a apresentação do vencedor.",
      },

      {
        type: "feature",
        title: "Contagem regressiva do sorteio",
        description:
          "A interface foi preparada para apresentar uma contagem regressiva sincronizada com o horário oficial do evento e atualizar automaticamente seu estado sem exigir recarregamento manual.",
      },

      {
        type: "improvement",
        title: "Responsividade da CWL",
        description:
          "A classificação e a visão das rodadas receberam novos ajustes para melhorar alinhamento, legibilidade e aproveitamento de espaço em dispositivos móveis.",
      },

      {
        type: "improvement",
        title: "Simplificação das zonas da liga",
        description:
          "As setas de promoção e rebaixamento foram removidas após a adoção das cores das zonas como indicador principal, reduzindo ruído visual especialmente no mobile.",
      },

      {
        type: "improvement",
        title: "Organização da página da CWL",
        description:
          "A composição da página foi revisada para eliminar renderizações duplicadas e manter ranking, progresso da temporada, evento do Passe e confrontos organizados em uma única experiência.",
      },

      {
        type: "technical",
        title: "Persistência com SQLite nativo",
        description:
          "Foi adicionada uma camada persistente utilizando node:sqlite no Node.js 24 para armazenar eventos do Passe, participantes elegíveis e vencedores oficiais.",
      },

      {
        type: "technical",
        title: "Repository do Passe de Temporada",
        description:
          "Foi criada uma camada dedicada de repository para centralizar consultas, criação de eventos, congelamento de participantes, persistência do vencedor e controle da revelação.",
      },

      {
        type: "technical",
        title: "Service do ciclo do evento",
        description:
          "Foi implementado um serviço responsável por orquestrar o ciclo completo do Passe, incluindo encerramento da CWL, agendamento, sorteio, persistência e liberação segura do resultado.",
      },

      {
        type: "technical",
        title: "Proteção contra revelação antecipada",
        description:
          "O backend passou a controlar separadamente os momentos de sorteio e revelação, impedindo que o vencedor seja enviado ao frontend antes do horário autorizado.",
      },
    ],
  },
  {
    version: "0.8.2",
    title: "CWL Intelligence",
    date: "2026-08-07",

    summary:
      "A Clash War League evoluiu para um verdadeiro painel estratégico, permitindo navegar entre rodadas, consultar automaticamente qualquer confronto disponível e analisar matematicamente as possibilidades de vitória, empate ou derrota de cada guerra da temporada.",

    changes: [
      {
        type: "feature",
        title: "Seleção dinâmica de rodadas",
        description:
          "As sete rodadas da temporada passaram a ser navegáveis diretamente pela interface, permitindo alternar entre os confrontos sem recarregar a página.",
      },

      {
        type: "feature",
        title: "Consulta automática das guerras",
        description:
          "Os confrontos da rodada selecionada são consultados automaticamente através da Clash API, exibindo apenas as guerras disponíveis naquele momento.",
      },

      {
        type: "feature",
        title: "Identificação automática do adversário",
        description:
          "Os cards das rodadas passaram a identificar automaticamente o adversário do clã selecionado sempre que o confronto estiver disponível.",
      },

      {
        type: "feature",
        title: "Destaque do confronto selecionado",
        description:
          "A rodada atualmente selecionada recebe destaque visual e atualiza instantaneamente todos os confrontos exibidos na página.",
      },

      {
        type: "feature",
        title: "Análise matemática dos confrontos",
        description:
          "Foi implementado um mecanismo capaz de interpretar o estado atual da guerra e calcular automaticamente as possibilidades matemáticas de vitória, empate ou derrota.",
      },

      {
        type: "feature",
        title: "Indicadores inteligentes de cenário",
        description:
          "Cada confronto passou a exibir automaticamente quando um clã está na frente, ainda possui chances matemáticas de vencer, ou quando a derrota já está matematicamente confirmada.",
      },

      {
        type: "feature",
        title: "Projeção de estrelas restantes",
        description:
          "Os confrontos agora calculam automaticamente a quantidade máxima de estrelas ainda alcançáveis e o mínimo necessário para evitar uma derrota.",
      },

      {
        type: "improvement",
        title: "Interface das rodadas",
        description:
          "Os cards das rodadas foram redesenhados para apresentar adversário, estado atual do confronto e indicadores estratégicos de forma mais clara e intuitiva.",
      },

      {
        type: "improvement",
        title: "Experiência desktop e mobile",
        description:
          "Diversos ajustes visuais foram realizados para melhorar a navegação, organização das informações e responsividade da página da Clash War League.",
      },

      {
        type: "technical",
        title: "Engine de inteligência da CWL",
        description:
          "Foi criada a primeira engine de análise estratégica do Kings of Doom Command Center, preparando a arquitetura para futuras funcionalidades como classificação em tempo real, simulações de temporada, previsões de colocação e estatísticas avançadas.",
      },
    ],
  },
  {
    version: "0.8.1",
    title: "CWL War Room",
    date: "2026-08-05",

    summary:
      "Introdução da Sala de Guerra da Clash War League, adicionando páginas individuais para cada confronto, acompanhamento ofensivo, informações detalhadas dos ataques e estrutura preparada para inteligência avançada da temporada.",

    changes: [
      {
        type: "feature",
        title: "Sala de Guerra da CWL",
        description:
          "Cada confronto da Clash War League passou a possuir uma página exclusiva para acompanhamento detalhado da batalha.",
      },

      {
        type: "feature",
        title: "Navegação para os confrontos",
        description:
          "Os confrontos da CWL agora permitem acessar diretamente a Sala de Guerra através do botão 'Ver Guerra'.",
      },

      {
        type: "feature",
        title: "Resumo do confronto",
        description:
          "A Sala de Guerra apresenta placar atualizado, estrelas, destruição, quantidade de ataques realizados e estado atual da batalha.",
      },

      {
        type: "feature",
        title: "Acompanhamento ofensivo",
        description:
          "Foi implementado um painel que separa automaticamente jogadores que já realizaram seus ataques daqueles que ainda permanecem pendentes.",
      },

      {
        type: "feature",
        title: "Informações do atacante",
        description:
          "Cada ataque realizado passou a exibir posição no mapa, nome do jogador, Centro de Vila, estrelas conquistadas e porcentagem de destruição.",
      },

      {
        type: "feature",
        title: "Informações do alvo atacado",
        description:
          "Os ataques agora identificam automaticamente a base adversária atingida, exibindo posição no mapa, nome do defensor e seu respectivo Centro de Vila.",
      },

      {
        type: "feature",
        title: "Alternância entre os clãs da guerra",
        description:
          "A Sala de Guerra permite alternar entre os dois participantes do confronto para acompanhar ofensivamente qualquer um dos lados.",
      },

      {
        type: "improvement",
        title: "Preparação para múltiplos confrontos",
        description:
          "A arquitetura da Sala de Guerra foi expandida para suportar futuramente qualquer confronto da temporada, independentemente do clã selecionado.",
      },

      {
        type: "improvement",
        title: "Componentes reutilizáveis",
        description:
          "A estrutura dos componentes da Sala de Guerra foi reorganizada para facilitar futuras expansões da inteligência da CWL.",
      },

      {
        type: "technical",
        title: "Base para inteligência avançada",
        description:
          "A nova arquitetura prepara o portal para histórico das rodadas, estatísticas ofensivas, timeline dos ataques, mapas completos e futuras análises avançadas da Clash War League.",
      },
    ],
  },
  {
    version: "0.8.0",
    title: "CWL Intelligence Foundation",
    date: "2026-08-02",

    summary:
      "Primeira estrutura do CWL Command Center, introduzindo temporadas, escalações, rodadas, confrontos, suporte multi-clã e arquitetura preparada para classificação em tempo real.",

    changes: [
      {
        type: "feature",
        title: "Página completa da Clash War League",
        description:
          "O portal agora possui uma área exclusiva para acompanhar toda a temporada da Liga de Guerras de Clãs.",
      },
      {
        type: "feature",
        title: "Suporte multi-clã",
        description:
          "A CWL passou a acompanhar automaticamente K.O.D. e K.O.D.rec, respeitando o clã selecionado na navegação.",
      },
      {
        type: "feature",
        title: "Calendário das rodadas",
        description:
          "Todas as sete rodadas da temporada são exibidas com seus confrontos e status atual.",
      },
      {
        type: "feature",
        title: "Distribuição dos Centros de Vila",
        description:
          "Cada clã participante apresenta a composição completa dos Centros de Vila inscritos na temporada.",
      },
      {
        type: "feature",
        title: "Placar em tempo real",
        description:
          "Os confrontos exibem estrelas, destruição, ataques realizados e atualização automática conforme a Clash API.",
      },
      {
        type: "improvement",
        title: "Leitura inteligente dos confrontos",
        description:
          "Os cards identificam automaticamente guerras em preparação, aguardando primeiros ataques, batalhas em andamento e resultados parciais.",
      },
      {
        type: "improvement",
        title: "Destaque do clã selecionado",
        description:
          "O confronto do clã atualmente selecionado recebe identidade visual exclusiva e maior destaque para facilitar o acompanhamento.",
      },
      {
        type: "improvement",
        title: "Compatibilidade total com o seletor de clãs",
        description:
          "A troca entre K.O.D. e K.O.D.rec agora funciona em toda a área da CWL mantendo o contexto da navegação.",
      },
      {
        type: "feature",
        title: "CWL Command Center",
        description:
          "O portal passou a possuir uma área dedicada para acompanhamento da Liga de Guerras de Clãs.",
      },

      {
        type: "feature",
        title: "Integração com a Clash War League",
        description:
          "O sistema consulta automaticamente o grupo atual da CWL através da API oficial do Clash of Clans.",
      },

      {
        type: "feature",
        title: "Visão geral da temporada",
        description:
          "A página apresenta temporada, estado da liga, quantidade de clãs participantes, rodadas disponíveis e guerras já criadas.",
      },

      {
        type: "feature",
        title: "Escalações da CWL",
        description:
          "Cada clã participante passou a exibir sua composição completa de Centros de Vila e quantidade de jogadores inscritos.",
      },

      {
        type: "feature",
        title: "Calendário da temporada",
        description:
          "As sete rodadas da CWL passaram a ser apresentadas juntamente com os confrontos disponíveis da rodada atual.",
      },

      {
        type: "feature",
        title: "Confrontos da liga",
        description:
          "Cada confronto apresenta escudos, participantes, estado da guerra, estrelas, destruição e informações da batalha.",
      },

      {
        type: "feature",
        title: "Suporte multi-clã",
        description:
          "A CWL agora suporta independentemente os clãs K.O.D. e K.O.D.rec através de rotas próprias.",
      },

      {
        type: "improvement",
        title: "Navegação contextual",
        description:
          "A troca de clã preserva automaticamente o módulo atual (Painel, Guerra ou CWL), proporcionando uma navegação consistente em todo o portal.",
      },

      {
        type: "feature",
        title: "Estado para períodos sem CWL",
        description:
          "Quando o clã não participa de uma temporada ativa, a página apresenta uma experiência visual dedicada e prepara o espaço para o futuro histórico de temporadas.",
      },

      {
        type: "technical",
        title: "Arquitetura reutilizável",
        description:
          "A estrutura da Sala de Guerra foi preparada para ser reutilizada futuramente nas guerras individuais da Clash War League.",
      },
    ],
  },
  {
    version: "0.7.0",
    title: "War Intelligence",
    date: "2026-08-01",
    summary:
      "A Sala de Guerra agora apresenta inteligência individual dos participantes, histórico expansível de ataques, métricas ofensivas e defensivas e uma experiência visual aprimorada.",

    changes: [
      {
        type: "feature",
        title: "Indicadores ofensivos por jogador",
        description:
          "Cada participante agora apresenta ataques utilizados, ataques restantes, estrelas conquistadas e destruição acumulada.",
      },
      {
        type: "feature",
        title: "Indicadores defensivos individuais",
        description:
          "Os cards passaram a exibir a quantidade de ataques recebidos e o melhor resultado obtido contra cada base.",
      },
      {
        type: "feature",
        title: "Histórico de ataques realizados",
        description:
          "Cada jogador possui uma área expansível com todos os ataques executados durante a guerra.",
      },
      {
        type: "feature",
        title: "Histórico de ataques recebidos",
        description:
          "As bases agora apresentam todos os ataques recebidos, permitindo identificar rapidamente quem atacou cada jogador.",
      },
      {
        type: "feature",
        title: "Identificação completa dos confrontos",
        description:
          "O histórico apresenta atacante, alvo, posição no mapa, estrelas, destruição e duração de cada ataque.",
      },
      {
        type: "improvement",
        title: "Detalhes expansíveis",
        description:
          "O histórico individual permanece oculto até que o usuário selecione Ver detalhes, preservando a leitura compacta do mapa.",
      },
      {
        type: "improvement",
        title: "Duração em minutos e segundos",
        description:
          "Os tempos dos ataques agora são apresentados em um formato legível, eliminando a necessidade de conversão manual.",
      },
      {
        type: "improvement",
        title: "Posições padronizadas",
        description:
          "As posições do mapa passaram a utilizar dois dígitos, como #01, #02 e #10, mantendo o alinhamento visual.",
      },
      {
        type: "improvement",
        title: "Cores por perspectiva",
        description:
          "Os resultados defensivos agora utilizam cores diferentes conforme representem um resultado positivo ou negativo para o clã selecionado.",
      },
      {
        type: "improvement",
        title: "Experiência mobile da guerra",
        description:
          "O layout mobile passou a exibir os nomes reais dos clãs, posições compactas e informações individuais organizadas.",
      },
      {
        type: "feature",
        title: "Footer global",
        description:
          "Todas as páginas localizadas receberam um rodapé com identidade do projeto, versão atual e links de navegação.",
      },
      {
        type: "improvement",
        title: "Navegação entre Releases e Roadmap",
        description:
          "O rodapé permite acessar diretamente o histórico de versões e a seção pública do roadmap.",
      },
      {
        type: "improvement",
        title: "Hero com identidade K.O.D.",
        description:
          "O escudo genérico foi substituído pelo logotipo oficial do K.O.D., reforçando a identidade visual do portal.",
      },
      {
        type: "improvement",
        title: "Animação do logotipo",
        description:
          "O Hero recebeu iluminação dourada, flutuação suave e efeitos visuais compatíveis com desktop e dispositivos móveis.",
      },
      {
        type: "technical",
        title: "Componente de histórico especializado",
        description:
          "O histórico de ataques foi isolado em um componente próprio, permitindo evolução independente e reutilização futura.",
      },
      {
        type: "technical",
        title: "Estado interativo nos cards da guerra",
        description:
          "Os participantes passaram a controlar individualmente a abertura e o fechamento de seus detalhes.",
      },
      {
        type: "improvement",
        title: "Resumo compacto do melhor ataque recebido",
        description:
          "O componente passou a apresentar estrelas, destruição e duração em uma única linha, reduzindo espaço e melhorando a leitura em dispositivos móveis.",
      },
      {
        type: "improvement",
        title: "Layout responsivo da Sala de Guerra",
        description:
          "Os componentes da guerra receberam ajustes específicos para desktop e dispositivos móveis, preservando a experiência visual em ambos os ambientes.",
      },
      {
        type: "improvement",
        title: "Botão de detalhes otimizado",
        description:
          "Na versão mobile, o botão de detalhes foi reposicionado ao lado do resultado do melhor ataque recebido, reduzindo a altura dos cards sem alterar o layout do desktop.",
      },
      {
        type: "improvement",
        title: "Hero redesenhado",
        description:
          "O Hero principal passou a utilizar o logotipo oficial do K.O.D. em destaque, com maior escala, reforçando a identidade visual da plataforma.",
      },
      {
        type: "improvement",
        title: "Efeitos visuais do Hero",
        description:
          "Foram adicionados efeitos de iluminação, flutuação e destaque visual ao logotipo principal, proporcionando uma experiência mais moderna tanto em computadores quanto em dispositivos móveis.",
      },
    ],
  },

  {
    version: "0.6.0",
    title: "War Intelligence Foundation",
    date: "2026-08-01",
    summary:
      "Evolução da Sala de Guerra com acompanhamento individual dos participantes, mapa comparativo entre os clãs e navegação dinâmica por clã.",

    changes: [
      {
        type: "feature",
        title: "Mapa comparativo da guerra",
        description:
          "As bases do clã selecionado e do adversário agora são apresentadas lado a lado, organizadas pela posição ocupada no mapa.",
      },
      {
        type: "feature",
        title: "Ataques pendentes",
        description:
          "Criada uma seção que identifica jogadores com nenhum, um ou dois ataques ainda disponíveis.",
      },
      {
        type: "feature",
        title: "Resumo defensivo",
        description:
          "O mapa apresenta a quantidade de bases destruídas, danificadas e ainda não atacadas em cada lado da guerra.",
      },
      {
        type: "feature",
        title: "Sala de Guerra por clã",
        description:
          "K.O.D. e K.O.D.rec passaram a possuir páginas próprias de guerra por meio das rotas dinâmicas /war/kod e /war/kod-rec.",
      },
      {
        type: "improvement",
        title: "Navegação contextual por clã",
        description:
          "O Hero, o resumo da guerra e o seletor de clãs passaram a respeitar o clã atualmente selecionado.",
      },
      {
        type: "improvement",
        title: "Dashboard unificado",
        description:
          "A página inicial agora redireciona para o painel completo do clã principal, eliminando uma implementação duplicada e incompleta.",
      },
      {
        type: "improvement",
        title: "Identificação correta no seletor",
        description:
          "O seletor reconhece o clã atual tanto nas rotas /clans/[slug] quanto nas rotas /war/[clan].",
      },
      {
        type: "fix",
        title: "Diagnóstico de erros da Clash API",
        description:
          "O sistema agora diferencia histórico privado, IP não autorizado e indisponibilidade temporária da API.",
      },
      {
        type: "technical",
        title: "Tipagem dos participantes da guerra",
        description:
          "Foram adicionados os modelos de membros, ataques realizados e melhores ataques recebidos.",
      },
      {
        type: "technical",
        title: "Fundação para inteligência de guerra",
        description:
          "A estrutura atual prepara o portal para Timeline, histórico por jogador, histórico por base e análises de desempenho.",
      },
    ],
  },

  {
    version: "0.5.0",
    title: "War Center",
    date: "2026-07-29",
    summary:
      "Primeira versão da Sala de Guerra, com uma página dedicada ao acompanhamento da guerra atual utilizando dados reais da Clash of Clans API.",

    changes: [
      {
        type: "feature",
        title: "Sala de Guerra",
        description:
          "Criada uma página dedicada para acompanhar a guerra atual do clã.",
      },
      {
        type: "feature",
        title: "Dados reais da guerra",
        description:
          "A Sala de Guerra exibe o placar, as estrelas, a destruição, os ataques realizados e o tamanho da guerra utilizando a API oficial do Clash of Clans.",
      },
      {
        type: "feature",
        title: "Contagem regressiva",
        description:
          "Adicionado um contador atualizado automaticamente para exibir o tempo restante da preparação ou da batalha.",
      },
      {
        type: "improvement",
        title: "Visão geral reutilizável",
        description:
          "O componente de guerra foi reutilizado entre o painel principal e a página dedicada, evitando duplicação de código.",
      },
      {
        type: "improvement",
        title: "Nomenclatura arquitetural",
        description:
          "O componente CurrentWarPreview foi renomeado para WarOverview para representar melhor sua responsabilidade dentro do projeto.",
      },
      {
        type: "fix",
        title: "Normalização das datas",
        description:
          "Corrigido o tratamento das datas retornadas pela Clash API, impedindo valores inválidos no contador da guerra.",
      },
      {
        type: "technical",
        title: "Base do War Center",
        description:
          "Estruturada a página que receberá futuras funcionalidades de análise e acompanhamento das guerras.",
      },
    ],
  },

  {
    version: "0.4.0",
    title: "Inteligência de jogadores",
    date: "2026-07-26",
    summary:
      "Integração com os perfis individuais dos jogadores para exibir informações competitivas mais completas e confiáveis.",

    changes: [
      {
        type: "feature",
        title: "Integração com a Player API",
        description:
          "O portal passou a consultar individualmente o perfil de cada jogador utilizando o endpoint oficial de jogadores da Clash of Clans API.",
      },
      {
        type: "feature",
        title: "Liga individual atualizada",
        description:
          "A liga atual dos jogadores agora utiliza prioritariamente o campo leagueTier retornado pelo perfil individual.",
      },
      {
        type: "feature",
        title: "Melhor temporada ranqueada",
        description:
          "Os cards passaram a exibir os troféus e a colocação da melhor temporada registrada na Liga Lendária.",
      },
      {
        type: "improvement",
        title: "Fallback de informações",
        description:
          "Quando os dados individuais não estão disponíveis, o portal utiliza as informações básicas presentes na lista de membros do clã.",
      },
      {
        type: "improvement",
        title: "Tratamento de jogadores sem ranking",
        description:
          "Informações como Unranked são ocultadas quando não representam uma classificação competitiva válida.",
      },
      {
        type: "improvement",
        title: "Resiliência no carregamento",
        description:
          "Uma falha na consulta de um jogador não impede que os demais membros do clã sejam carregados normalmente.",
      },
      {
        type: "technical",
        title: "Separação entre Clan e Player",
        description:
          "Os dados de clã e jogador passaram a utilizar modelos independentes, preservando as responsabilidades de cada endpoint.",
      },
      {
        type: "technical",
        title: "Serviço especializado de jogadores",
        description:
          "Criado o arquivo services/player.service.ts para centralizar as consultas aos perfis individuais.",
      },
      {
        type: "technical",
        title: "Tipagem completa de jogadores",
        description:
          "Criado o arquivo types/player.ts com os tipos utilizados pelos dados retornados pelo endpoint oficial de jogadores.",
      },
      {
        type: "technical",
        title: "Cache de consultas",
        description:
          "As consultas individuais receberam cache com revalidação periódica para reduzir chamadas repetidas à API.",
      },
      {
        type: "technical",
        title: "Composição de dados",
        description:
          "Criada uma estrutura que combina os dados básicos do membro com seu perfil individual sem modificar o modelo original do clã.",
      },
    ],
  },

  {
    version: "0.3.0",
    title: "Formação dos clãs",
    date: "2026-07-26",
    summary:
      "Nova experiência visual para consulta dos membros dos clãs Kings of Doom.",

    changes: [
      {
        type: "feature",
        title: "Lista completa de membros",
        description:
          "Adicionada uma seção responsiva com todos os jogadores atualmente pertencentes ao clã selecionado.",
      },
      {
        type: "feature",
        title: "Cards individuais de jogadores",
        description:
          "Cada membro agora possui um card com Centro de Vila, cargo, ranking, troféus, doações e nível de experiência.",
      },
      {
        type: "feature",
        title: "Imagens dos Centros de Vila",
        description:
          "Adicionadas imagens reais dos Centros de Vila com escala e posicionamento configuráveis individualmente.",
      },
      {
        type: "feature",
        title: "Brasões das ligas",
        description:
          "Os cards agora exibem o brasão e o nome da liga atual de cada jogador.",
      },
      {
        type: "improvement",
        title: "Identificação visual de cargos",
        description:
          "Líderes, co-líderes, anciãos e membros receberam badges visuais diferentes.",
      },
      {
        type: "improvement",
        title: "Layout responsivo",
        description:
          "A grade de membros foi adaptada para celulares, tablets, notebooks e monitores grandes.",
      },
      {
        type: "technical",
        title: "Biblioteca central de assets",
        description:
          "Os caminhos e ajustes das imagens dos Centros de Vila passaram a ser controlados pelo arquivo config/assets.ts.",
      },
    ],
  },

  {
    version: "0.2.0",
    title: "Navegação entre clãs",
    date: "2026-07-25",
    summary:
      "Implementação da navegação dinâmica entre os clãs do ecossistema Kings of Doom.",

    changes: [
      {
        type: "feature",
        title: "Rotas dinâmicas de clãs",
        description:
          "Cada clã passou a possuir uma rota própria utilizando um identificador amigável.",
      },
      {
        type: "feature",
        title: "Seletor de clãs",
        description:
          "A barra de navegação recebeu um seletor para alternar rapidamente entre K.O.D. e K.O.D.rec.",
      },
      {
        type: "improvement",
        title: "Preservação do idioma",
        description:
          "O idioma atual permanece ativo durante a navegação entre os clãs.",
      },
      {
        type: "technical",
        title: "Serviços especializados",
        description:
          "As consultas de clã e guerra foram separadas em serviços independentes.",
      },
    ],
  },

  {
    version: "0.1.0",
    title: "Fundação do Command Center",
    date: "2026-07-24",
    summary: "Primeira versão funcional do painel oficial Kings of Doom.",

    changes: [
      {
        type: "feature",
        title: "Dashboard principal",
        description: "Criação do painel inicial com informações gerais do clã.",
      },
      {
        type: "feature",
        title: "Integração com a Clash of Clans API",
        description:
          "O portal passou a consultar informações reais diretamente da API oficial.",
      },
      {
        type: "feature",
        title: "Prévia da guerra atual",
        description:
          "Adicionada uma seção para acompanhar o estado da guerra em andamento.",
      },
      {
        type: "technical",
        title: "Infraestrutura de produção",
        description:
          "Configuração do Next.js, Nginx, PM2, HTTPS e comunicação com a API por IP fixo.",
      },
    ],
  },
];

/**
 * Roadmap público do Kings of Doom Command Center.
 *
 * As fases devem permanecer organizadas na ordem prevista
 * de desenvolvimento.
 */
export const roadmap: RoadmapPhase[] = [
  {
  "phase": 8,
  "title": "KODA Premium Launch",
  "status": "next",
  "description": "Publicar os preços oficiais e preparar o lançamento comercial dos planos da KODA.",
  "items": [
    {
      "title": "Preços oficiais",
      "description": "Atualizar assinaturas e adicionais nos três idiomas e moedas previstas somente após aprovação comercial."
    },
    {
      "title": "Contratação pelo WhatsApp",
      "description": "Validar o fluxo de assinatura diretamente na KODA e comunicar a data oficial pelos canais do produto."
    },
    {
      "title": "Validação do lançamento",
      "description": "Conferir planos, demonstrações, pagamentos e comunicação antes da publicação."
    }
  ]
},
  {
    phase: 7,
    title: "CWL — elegibilidade, classificação geral e convocação excepcional",
    status: "next",
    description:
      "Mostrar o desempenho de todos os membros e ajudar a preencher vagas sem reduzir a régua de elegibilidade.",
    items: [
      {
        title: "Desempenho de todos os membros",
        description:
          "Exibir ataques válidos, utilização, médias e taxa de triplas. Indicar os critérios abaixo da meta e distinguir amostra insuficiente de baixo desempenho.",
      },
      {
        title: "Convocação excepcional e linha de corte",
        description:
          "Ordem sugerida de convocação já disponível; permanece a validação com as duas últimas CWLs e a decisão final da liderança.",
      },
    ],
  },
  {
    phase: 1,
    title: "War Intelligence — conclusão",
    status: "in-development",
    description:
      "Concluir a inteligência operacional da Sala de Guerra utilizando a infraestrutura histórica persistente já construída para transformar ataques e resultados em informações rápidas para tomada de decisão.",

    items: [
      {
        title: "Pesquisa por jogador",
        description:
          "Permitir localizar rapidamente um participante na guerra atual e nos confrontos históricos.",
      },
      {
        title: "Filtros por resultado",
        description:
          "Filtrar ataques por estrelas, destruição, atacante, alvo, posição e resultado ofensivo.",
      },
      {
        title: "Timeline completa",
        description:
          "Organizar cronologicamente todos os ataques realizados pelos dois clãs durante o confronto.",
      },
      {
        title: "Resumo final da guerra",
        description:
          "Gerar uma visão consolidada após o encerramento com resultado, principais números e destaques do confronto.",
      },
      {
        title: "Destaques ofensivos",
        description:
          "Identificar automaticamente os melhores desempenhos ofensivos da guerra utilizando estrelas, destruição e contexto dos ataques.",
      },
      {
        title: "Destaques defensivos",
        description:
          "Identificar automaticamente as bases com melhor desempenho defensivo durante o confronto.",
      },
      {
        title: "Relatório individual",
        description:
          "Consolidar em uma visão rápida os ataques realizados, resultados e desempenho defensivo de cada participante.",
      },
    ],
  },

  {
    phase: 2,
    title: "CWL Intelligence — próxima evolução",
    status: "next",
    description:
      "Expansão da inteligência da Clash War League após a conclusão da fundação, da Sala de Guerra, da classificação e do evento automático do Passe de Temporada.",

    items: [
      {
        title: "Histórico de temporadas",
        description:
          "Temporadas arquivadas já disponíveis; manter validação de integridade e cobertura histórica.",
      },
      {
        title: "Histórico de desempenho por jogador",
        description:
          "Consolidar participação, ataques, estrelas e destruição dos jogadores ao longo de múltiplas temporadas.",
      },
      {
        title: "Estatísticas acumuladas da CWL",
        description:
          "Criar indicadores históricos dos clãs com resultados, posições, estrelas, destruição e aproveitamento por temporada.",
      },
      {
        title: "Resumo final da temporada",
        description:
          "Gerar uma visão consolidada ao término da CWL com classificação final, desempenho do clã e principais destaques.",
      },
      {
        title: "Arquivo dos vencedores do Passe",
        description:
          "Vencedores oficiais já disponíveis por edição; ampliar e validar a cobertura das métricas históricas de elegibilidade.",
      },
      {
        title: "Evolução da inteligência competitiva",
        description:
          "Utilizar os dados históricos persistidos para comparações, tendências e futuras análises estratégicas da CWL.",
      },
    ],
  },

  {
    phase: 3,
    title: "Player Intelligence & Event History",
    status: "in-development",
    description:
      "Consolidar o histórico individual dos jogadores através de Guerras, CWL, Jogos do Clã, Raid Weekend e demais fontes persistidas pelo Command Center.",

    items: [
      {
        title: "Histórico de guerras",
        description:
          "Consolidar participação, ataques, estrelas, destruição e desempenho ofensivo ao longo das guerras.",
      },
      {
        title: "Histórico de CWL",
        description:
          "Acompanhar participação e desempenho individual ao longo das temporadas da Clash War League.",
      },
      {
        title: "Histórico de Jogos do Clã",
        description:
          "Preservar pontuação, posição e participação individual em cada edição dos Jogos do Clã.",
      },
      {
        title: "Histórico de Raid Weekend",
        description:
          "Preservar ataques, Capital Gold, utilização dos ataques e evolução individual entre Raid Weekends.",
      },
      {
        title: "Confiabilidade da coleta histórica",
        description:
          "Automatizar collectors e preservar participantes mesmo após mudanças na composição atual dos clãs.",
      },
      {
        title: "Capital Contributions",
        description:
          "Construir snapshots para calcular e acompanhar contribuições individuais realizadas na Capital do Clã.",
      },
      {
        title: "Localização completa do Arsenal",
        description:
          "Nomenclatura das sete categorias disponível em PT-BR, EN e ES; manter revisão residual e novos assets.",
      },
      {
        title: "Auditoria final de assets",
        description:
          "Localizar, substituir e validar imagens ausentes ou incorretas e concluir os ajustes pontuais de escala e posicionamento do Arsenal.",
      },
    ],
  },

  {
    phase: 4,
    title: "KODA — experiência pública e Player Value",
    status: "in-development",
    description:
      "Expandir a KODA como assistente oficial do ecossistema Kings of Doom, conectando WhatsApp, Command Center e Player Intelligence em experiências úteis para jogadores, líderes e co-líderes.",

    items: [
      {
        title: "Refinamento da landing pública",
        description:
          "Landing KODA redesenhada e motor visual compartilhado homologado; atualizar screenshots e conteúdo conforme evolução do produto.",
      },
      {
        title: "Estado completo da conta",
        description:
          "Criar uma visualização compartilhável com Heróis, Equipamentos, Tropas, Feitiços, Máquinas de Cerco e Pets do jogador.",
      },
      {
        title: "Liga de Troféus individual",
        description:
          "Levar para o COC Bot uma visão rápida do desempenho ranqueado e da evolução individual do jogador.",
      },
      {
        title: "Histórico individual",
        description:
          "Integrar progressivamente Guerra, CWL, Raid Weekend e Jogos do Clã às respostas e cards do COC Bot.",
      },
      {
        title: "Identidade visual compartilhada",
        description:
          "Manter cards e imagens gerados pelo COC Bot alinhados ao mesmo design system utilizado pelo Command Center.",
      },
    ],
  },

  {
    phase: 5,
    title: "Community",
    status: "planned",
    description:
      "Criação de ferramentas voltadas à gestão, organização e desenvolvimento dos membros.",

    items: [
      {
        title: "Gestão de membros",
        description:
          "Criar recursos para acompanhar a composição e a atividade do clã.",
      },
      {
        title: "Histórico individual",
        description:
          "Consolidar a participação e os resultados de cada jogador.",
      },
      {
        title: "Recrutamento",
        description:
          "Criar ferramentas para apoiar o processo de entrada de novos membros.",
      },
      {
        title: "Funções e permissões",
        description:
          "Organizar recursos específicos para líderes, co-líderes e membros.",
      },
    ],
  },

  {
    phase: 6,
    title: "Analytics e inteligência competitiva",
    status: "future",
    description:
      "Criação de ferramentas avançadas para acompanhar evolução, participação e desempenho.",

    items: [
      {
        title: "Evolução de troféus",
        description:
          "Acompanhar mudanças na quantidade de troféus dos jogadores ao longo do tempo.",
      },
      {
        title: "Histórico de doações",
        description:
          "Registrar e comparar a participação dos membros nas doações do clã.",
      },
      {
        title: "Desempenho em guerras",
        description:
          "Gerar médias de estrelas, destruição e aproveitamento por jogador.",
      },
      {
        title: "Indicadores de atividade",
        description:
          "Criar métricas para ajudar a identificar participação e regularidade.",
      },
      {
        title: "Insights automáticos",
        description:
          "Transformar os dados coletados em informações prontas para consulta.",
      },
    ],
  },
];
