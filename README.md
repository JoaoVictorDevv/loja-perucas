# VLR Cabelos

Site-catálogo da **VLR Cabelos**, marca da Val Cherri especializada em cabelo 100% humano do Sul, sem misturas, com mais de 10 anos de experiência, atendimento no **varejo** e no **atacado** e envio para todo o Brasil.

O site é uma vitrine. Ele **não faz pagamentos**, não coleta dados de cartão, não confirma preços e não cria pedidos em um servidor. A cliente monta uma lista de cabelos (o "pedido") e envia essa lista pelo WhatsApp, onde valores, pagamento e frete são combinados com a Val.

---

## Sumário

1. [Públicos e objetivos](#públicos-e-objetivos)
2. [Páginas](#páginas)
3. [Campanha de festas de fim de ano](#campanha-de-festas-de-fim-de-ano)
4. [Design](#design)
5. [Celular](#celular)
6. [Estrutura de pastas](#estrutura-de-pastas)
7. [Dados e regra de ouro](#dados-e-regra-de-ouro)
8. [Como rodar](#como-rodar)
9. [Validação](#validação)
10. [Variáveis de ambiente](#variáveis-de-ambiente)
11. [Convenção de commits](#convenção-de-commits)
12. [Pendências com a cliente](#pendências-com-a-cliente)
13. [Histórico de mudanças](#histórico-de-mudanças)

---

## Públicos e objetivos

O site tem duas jornadas separadas, cada uma com um objetivo próprio. A divisão deixa claro para cada pessoa o que ela pode fazer e qual é o próximo passo.

| Público | Página | Objetivo | Ação principal |
|---|---|---|---|
| Varejo (cliente final) | `/varejo` | Escolher o cabelo e pedir orçamento | "Quero meu cabelo para as festas" / "Pedir orçamento" → WhatsApp com mensagem pronta |
| Atacado (salões, cabeleireiras, revendas) | `/atacado` | Pedir a tabela de atacado | Formulário "Peça a tabela de atacado" → WhatsApp com os dados do salão |

A página inicial (`/`) apresenta a marca e oferece as duas portas de entrada, lado a lado.

As mensagens de WhatsApp de cada público ficam em [`src/data/audiences.ts`](src/data/audiences.ts).

## Páginas

| Rota | O que tem |
|---|---|
| `/` | Abertura com a proposta da marca, cartões "Para você" e "Para salões e profissionais", números confirmados, vitrine, como funciona, história da Val e estoque do Instagram |
| `/varejo` | Abertura com tema de festas e contagem de dias, "Por que pedir agora", linhas de produto, vitrine, como comprar, Val, perguntas frequentes e chamada final |
| `/atacado` | Abertura profissional, "O que muda para o seu salão", linhas disponíveis, como funciona, formulário de pedido de tabela, Val e perguntas frequentes |
| `/catalogo` | Catálogo com busca, filtros sincronizados com a URL e ponte para o atacado |
| `/produto/[slug]` | Fotos, opções obrigatórias (comprimento, tonalidade), aviso do que falta escolher, adicionar ao pedido e dúvida no WhatsApp |
| `/carrinho` | Revisão do pedido e envio pelo WhatsApp |

## Campanha de festas de fim de ano

O varejo usa um tema de Natal e Réveillon em dezembro: faixa de anúncio no topo, fundo escuro com brilho dourado discreto, contagem de dias até a próxima festa e chamadas como "Chegue linda ao Natal e ao Réveillon".

Tudo é controlado em [`src/data/seasonalCampaign.ts`](src/data/seasonalCampaign.ts):

- `enabled`: liga ou desliga o tema.
- `endsAt`: último dia do tema (hoje, `2027-01-01`). Depois dessa data o site volta sozinho aos textos permanentes do varejo.
- `events`: datas usadas na contagem (Natal e Réveillon).

As páginas com tema são recalculadas a cada hora (`revalidate = 3600`), então a troca acontece sem precisar publicar de novo. A campanha não promete prazos de entrega nem descontos: prazos e valores são sempre combinados no WhatsApp.

## Design

Direção: moderna, editorial e contida, inspirada no padrão de marcas de extensões de cabelo que separam a loja da cliente final da área profissional, sem copiar nenhuma delas.

- **Tipografia:** Instrument Serif nos títulos e Inter no texto. Três tamanhos principais: título, corpo e apoio.
- **Cores:** marfim, areia, champagne, dourado suave e marrons de cabelo natural. Os tokens ficam em [`src/app/globals.css`](src/app/globals.css) no formato `R G B`, para aceitar transparência no Tailwind (`bg-espresso/60`).
- **Componentes de estilo** (em `globals.css`): `container-page`, `section`, `eyebrow`, `display-xl`, `display-lg`, `display-md`, `lead`, `btn-primary`, `btn-gold`, `btn-outline`, `btn-outline-light`, `btn-whatsapp`, `link-arrow`, `card`, `field`.
- **Contenção:** cada argumento da marca aparece uma vez por página; sem selos decorativos, sem textos em caixa alta espaçada, sem fotos de banco de imagens.

## Celular

- Barra fixa no rodapé da tela com a ação da página: "Ver cabelos" + "Orçamento" no varejo, "Pedir tabela" + "WhatsApp" no atacado. Fica oculta no produto e no pedido.
- O botão flutuante do WhatsApp aparece só no computador, para não cobrir a barra.
- Menu em tela cheia, com links grandes e atalhos para WhatsApp e Instagram.
- Vitrine em duas colunas e linhas de produto em trilho com rolagem lateral.
- Áreas de toque com no mínimo 44 px e respeito a `prefers-reduced-motion`.

## Estrutura de pastas

```text
src/
  app/
    page.tsx              Página inicial (escolha entre varejo e atacado)
    varejo/page.tsx       Jornada da cliente final (tema de festas)
    atacado/page.tsx      Jornada de salões e profissionais
    catalogo/page.tsx     Catálogo com filtros
    produto/[slug]/       Página de produto
    carrinho/page.tsx     Revisão do pedido
    globals.css           Tokens de design e componentes de estilo
    layout.tsx            Fontes, cabeçalho, rodapé e barras fixas
  components/
    common/               Header, Footer, MobileActionBar, botão do WhatsApp, ícones
    sections/             Seções compartilhadas (títulos, números, linhas, vitrine, passos, Val, perguntas)
    home/                 InstagramProof (e CustomerReviews, guardado para depoimentos reais)
    varejo/               FestiveCountdown
    atacado/              WholesaleForm
    catalog/              ProductCard, FilterBar
    product/              ProductDetailView
    cart/                 CartDrawer
  data/
    confirmedInfo.ts      Informações confirmadas pela cliente
    audiences.ts          Públicos, mensagens de WhatsApp e linhas de produto
    seasonalCampaign.ts   Campanha de festas
    placeholders.ts       Dados de exemplo (catálogo provisório)
  lib/
    whatsapp.ts           Links e mensagens do WhatsApp
    wholesale.ts          Mensagem do pedido de tabela de atacado
    cartLogic.ts          Regras do pedido
    dataService.ts        Acesso aos dados
    analytics.ts          Eventos de Meta Pixel e Google
```

## Dados e regra de ouro

A [constituição do projeto](docs/constitution.md) proíbe inventar produtos, preços, prazos, avaliações ou garantias.

- [`src/data/confirmedInfo.ts`](src/data/confirmedInfo.ts) guarda só o que a cliente confirmou.
- [`src/data/placeholders.ts`](src/data/placeholders.ts) guarda o catálogo de exemplo. Os textos dos produtos descrevem apenas o tipo de cabelo, sem promessas técnicas que não foram confirmadas.
- O formulário de atacado não salva nada: ele só monta o texto da mensagem e abre o WhatsApp.

## Como rodar

Requisitos: Node.js 20.9 ou superior e npm.

```bash
npm install
npm run dev
```

O site abre em `http://localhost:3000`.

## Validação

```bash
npm test           # testes (pedido, WhatsApp, atacado, campanha de festas, integridade do catálogo)
npm run typecheck  # tipos do TypeScript
npm run build      # build de produção
npm audit          # dependências
```

## Variáveis de ambiente

Copie `.env.example` para `.env.local`:

| Variável | Uso |
|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Número do WhatsApp com DDI e DDD, só dígitos |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel (opcional) |
| `NEXT_PUBLIC_GOOGLE_TAG_ID` | Google Ads / GA4 (opcional) |

Variáveis `NEXT_PUBLIC_` vão para o navegador e nunca devem conter segredos. Veja também [SECURITY.md](SECURITY.md).

## Convenção de commits

Mensagens em português, no formato `tipo(escopo): descrição`, uma mudança lógica por commit:

| Tipo | Quando usar |
|---|---|
| `feat` | Nova página, seção ou funcionalidade |
| `fix` | Correção de erro |
| `style` | Mudança visual sem nova funcionalidade |
| `refactor` | Reorganização de código sem mudar o comportamento |
| `docs` | Documentação (README, docs/) |
| `test` | Testes |
| `chore` | Configuração e manutenção |

Escopos usados: `home`, `varejo`, `atacado`, `catalogo`, `produto`, `pedido`, `layout`, `dados`, `readme`.

Todo commit que muda o site também atualiza este README.

## Pendências com a cliente

- Fotos e vídeos reais dos lotes (confirmar se as fotos atuais dos produtos são do estoque da Val).
- Catálogo real: produtos, comprimentos, tons e disponibilidade.
- Depoimentos reais de clientes, para ativar a seção de avaliações.
- Endereço do e-mail comercial (ex.: contato@ ou comercial@).
- Confirmar o foco: atacado, varejo ou os dois. O site já atende os dois públicos separadamente.

## Histórico de mudanças

### 2026-12-07 — Redesign completo e divisão entre varejo e atacado
- Novo sistema visual: tipografia, cores, botões e espaçamentos.
- Página inicial com escolha entre "Para você" e "Para salões e profissionais".
- Página `/varejo` com campanha de festas de fim de ano e contagem de dias.
- Página `/atacado` com formulário de pedido de tabela pelo WhatsApp.
- Barra de ações fixa e menu em tela cheia no celular.
- Catálogo, produto e pedido alinhados ao novo visual; aviso do que falta escolher no produto.
- Novos testes do pedido de atacado e da campanha de festas.

### 2026-12-07 — Revisão da página inicial
- Removidas seções repetidas, fotos de banco de imagens e promessas não confirmadas nos produtos.

## Pastas legadas

`legacy` e `legacy-aurora-vite` são referências históricas, fora do build atual. Não devem ser publicadas nem usadas como base para decisões de segurança.
