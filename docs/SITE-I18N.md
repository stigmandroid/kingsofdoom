# Internacionalização do K.O.D. Command Center

## Fase 1 — base f6b31b4

- Locales existentes: pt-BR (padrão), en e es; prefixo obrigatório.
- Next-intl e dicionários existentes, sem novas dependências.
- O idioma é definido exclusivamente pelo prefixo da URL. Sem seletor no menu ou rodapé, sem detecção automática por navegador ou cookie. Rotas sem prefixo usam pt-BR.
- Navbar, rodapé, seletor de clã, mensagem de recrutamento, Home competitiva,
  verificação de conta KODA e descrição compartilhada de metadados.
- Canonical e hreflang das páginas de Home dos dois clãs, sem alterar a landing KODA.
- Nomes de jogadores e clãs permanecem originais; nomes de ligas e cargos são traduzidos somente na interface por i18n/game-terms.ts. Valores da API, badges e cálculos não mudam. Métricas de Home usam o locale.

## Próximas fases (não incluídas nesta revisão)

1. Guerra atual, histórico, detalhes, tabelas, estados vazios e mensagens de erro.
2. CWL (classificação, rodadas, análises individuais e critérios de desempenho).
3. Eventos (Raid Weekend e Jogos do Clã), membros e perfil/arsenal completo.
4. Novidades, roadmap, SEO das demais rotas, telas de erro e regressão global.
5. Se necessário, localizar os PNGs originais no renderer do bot KODA em outro
   repositório; manter o contrato protegido e a geração original. A rota Premium
   não estava no snapshot enviado; precisa de uma base versionada separada.

Manter os cálculos, permissões, dados, serviços, rotas e preços existentes.
Não traduzir TAGs, comandos de bot, identificadores e valores de enum persistidos.

## Homologação

- Executar o teste de dicionários, os testes existentes da landing, TypeScript e build.
- Em 320, 360, 390, 768, 1024, 1440 e 1920 CSS px, conferir navegação,
  colunas e ausência de overflow; testar os três idiomas e os dois clãs.
- Abrir as três URLs diretamente; conferir ausência de seletor, preservação do locale nos links, nomes de ligas e cargos.
- Confirmar document.documentElement.lang, descrição e hreflang na Home.
- Verificar erros de sessão expirada e inválida, sem testar com tokens reais
  compartilhados em logs.
- Testar KODA R7 (Studio, PNG, personalização, preços e layout) sem alteração.
- Somente após aprovação: commit explícito dos arquivos desta fase, push, VPS.

## Fase 2 — módulos internos (primeira revisão)

- A URL continua sendo a única fonte de idioma; sem seletor ou cookie de idioma.
- `i18n/ui-copy.json` e `i18n/ui-copy.ts` concentram textos de apresentação das telas internas, sem alterar os identificadores da API.
- `UiText` resolve textos de interface usando o locale de `next-intl`, sem introduzir elementos no DOM. `UiCount` localiza contagem e plural.
- Guerra, CWL, Eventos, Membros e Novidades usam esse catálogo nas telas de entrada e vários componentes internos. Formatação explícita por locale foi adicionada a métricas dos módulos principais.
- Notas de versão 1.3.0, 1.2.0 e 1.1.0 traduzidas. Edições anteriores e roadmap conservam o conteúdo original, com indicação do arquivo original quando não traduzido. Revisão editorial das versões antigas, mensagens dinâmicas específicas dos módulos e PNGs da KODA continua pendente.
- Nenhuma regra de elegibilidade, pontuação, promoção/rebaixamento, persistência, API, segredo ou CSS foi alterada. Nomes e tags recebidos da API devem permanecer intactos.
- Testes: `node --import tsx scripts/test-site-i18n-phase2.mjs`, teste da fase 1, landing KODA, TypeScript e build. Testar páginas em PT/EN/ES nos clãs K.O.D. e K.O.D.rec, em desktop e mobile, inclusive estados sem dados, históricos e diálogos.

## Fase 3 — negociação automática de idioma (29/12/2026)

- A política das fases 1 e 2 era somente pela URL. A nova política utiliza a negociação de idioma nativa do next-intl pelo cabeçalho HTTP Accept-Language quando não há prefixo de locale na URL.
- Prefixo explícito /pt-BR, /en ou /es sempre prevalece; links internos mantêm o prefixo. Português (incluindo pt-BR), inglês e espanhol, com suas variantes regionais, utilizam os catálogos existentes. Sem idioma aceito ou sem correspondência, o padrão é en. O navegador pode oferecer idiomas em ordem de preferência.
- Não habilitar cookie de idioma; não adicionar seletor ou detecção por IP, não traduzir conteúdo do jogador ou alterar permissões.
- Preservar proxy.ts, exclusões de API/assets e rotas operacionais da KODA. Não modificar encaminhamentos, dados ou preços.
- Teste: npx tsx scripts/test-site-auto-locale.ts; executar também testes de i18n e build. Após deploy, conferir os redirecionamentos da URL raiz com Accept-Language em PT/EN/ES e idiomas não suportados, links com prefixo e preservação da query. Validar a camada de proxy HTTP em produção, sem forçar requisições a endpoints administrativos.

### Validação e implantação (29/12/2026, BRT)

- Commit `563ab93`, PR #16, merge `a16af76`. Windows: 131 checks de negociação automática, 268 mensagens alinhadas, 666 entradas da fase 2, testes de landing, Studio PNG/R7, ausência de preços públicos, geração de tipos e build de produção aprovados. Inicialmente Turbopack rejeitou a junction de node_modules externa à raiz da worktree; remover somente a junction conferida e executar npm ci local resolveu. Não compartilhar junction de node_modules em builds Turbopack isolados.
- VPS: fast-forward de `da206b9` a `a16af76` (incluiu PR #15 apenas documental), testes e build concluídos, kingsofdoom e koda online, `KOD_SITE_AUTO_LOCALE_DEPLOY_OK`.
- HTTP real em https://kingsofdoom.com/: 307 para /pt-BR com pt-BR e pt-PT; /en com en-US, bn-BD, hi-IN e ar-AE; /es com es-MX. /koda reproduziu PT/EN/ES/fallback EN; /en/koda com Accept-Language pt-BR e /pt-BR/koda com en-US responderam 200 sem alteração do prefixo.
- Não reabrir esses testes por um commit documental. Preservar rotas operacionais e catálogo atual; sem versão pública nova ou preços.
- Pendência técnica separada: npm ci local reportou 18 vulnerabilidades (8 moderadas, 8 altas e 2 críticas). Auditar dependências e aplicabilidade ao runtime em revisão própria, inclusive dependências de desenvolvimento, sem concluir que toda vulnerabilidade afeta produção nem executar npm audit fix --force indiscriminadamente. Não confundir build aprovado com auditoria de segurança.
