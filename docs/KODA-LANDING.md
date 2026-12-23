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
- Valores comerciais são apresentados como planejamento, sem iniciar cobrança
  ou assinatura. O aviso de projeto independente e o link à política de conteúdo
  de fãs devem permanecer visíveis.
- A página reutiliza as imagens e o contato WhatsApp do portal existente.

## Preços comerciais planejados

O idioma da rota seleciona a moeda de exibição, sem geolocalização nem cotação dinâmica.

| Idioma | Moeda | Jogador/mês | Clã/mês | Conta adicional/mês | Grupo adicional/mês |
| --- | --- | --- | --- | --- | --- |
| pt-BR | BRL | R$ 7,90 | R$ 12,90 | R$ 1,90 | R$ 2,90 |
| en | USD | US$ 3.99 | US$ 5.99 | US$ 0.99 | US$ 1.99 |
| es | EUR | 3,99 € | 5,99 € | 0,99 € | 1,99 € |

Adicionais internacionais fixos: USD 0.99 por conta e 1.99 por grupo;
EUR usa os mesmos valores numéricos de USD. Os preços aparecem nos planos
e no painel demonstrativo quando aplicável. Não há processamento de pagamentos.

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

## Studio com dados reais (R5)

- A consulta por TAG utiliza GET /api/koda/studio, exclusivamente leitura.
  Apenas arsenal, clan e rank são aceitos; o token CLASH_API_TOKEN permanece
  no servidor com IP autorizado. Não usa o gateway privado de desenvolvimento
  nem altera dados do bot, cadastro ou preferências.
- A saída é uma projeção fechada de dados públicos. O orçamento por processo
  é de 25 consultas novas por minuto (cada rank pode realizar duas chamadas),
  até 3 simultâneas, cache de 60 segundos e 256 entradas, timeout de 8 s por
  chamada. Em produção, recomenda-se também rate limiting no proxy reverso.
- /arsenal: nível de unidades, heróis, feitiços e equipamentos por vila;
  o array de tropas agrupa também pets e máquinas conforme o retorno da API.
  /clan: dados do clã e membros; /rank: perfil e registros observados da
  liga semanal, ou histórico recente da Lenda I. Sem inferência de pontos,
  ataques restantes, posição ou dados ausentes. Se a fonte secundária falhar,
  o perfil continua disponível e o histórico é marcado indisponível.
- Cards de dados reais usam layout web responsivo com paletas e marca-d'água,
  sem depender de imagens externas; exemplos originais continuam separados.
  O iframe não realiza requisições nem recebe credenciais.
- Testes: node --import tsx scripts/test-koda-studio.ts (fixtures, sem API real).
  Homologar consulta real na VPS com TAG conhecida e validar erros 404/429/503
  e os três idiomas antes de divulgação.
