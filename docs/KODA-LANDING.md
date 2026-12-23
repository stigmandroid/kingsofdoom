# Página pública da KODA

Rotas: `/pt-BR/koda`, `/en/koda`, `/es/koda`. O layout, cabeçalho, rodapé,
roteamento e seletor de idioma existentes permanecem no clash-dashboard.

- `components/koda/landing/{pt-BR,en,es}.json`: conteúdo e comandos localizados;
  manter as três versões em sincronia.
- `landing.css`: estilos restritos à classe `.koda-landing`.
- `runtime.ts`: interações do carrossel, busca de comandos, painéis e cards.
- `cards-*.json` / `themes.json`: exemplos de cards e paletas locais.
- Conteúdo HTML é estático e controlado pelo projeto; não inserir HTML vindo de
  visitantes. Os painéis são demonstrações isoladas em iframes, sem acesso à API,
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
| en | USD | US$ 3.99 | US$ 5.99 | US$ 0.96 | US$ 1.35 |
| es | EUR | 3,99 € | 5,99 € | 0,96 € | 1,35 € |

Adicionais internacionais: preço adicional BRL dividido pelo plano BRL
correspondente e multiplicado pelo plano USD, arredondado aos centavos.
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
