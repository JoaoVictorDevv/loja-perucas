# VLR Cabelos — Constituição do Projeto (Constitution.md)
**Documento Fundacional e Princípios Não Negociáveis**
Versão: 1.0.0 — Data de Vigência: Novembro/2026

---

## 1. Premissa Fundamental
A VLR Cabelos é uma marca especializada na venda de cabelos 100% humanos e mega hair de alto padrão (atacado e varejo), com envio para todo o Brasil. O site opera exclusivamente como **vitrine digital de alta elegância e catálogo consultivo**, permitindo que o cliente monte seu pedido e solicite o orçamento via WhatsApp.

---

## 2. Artigos Constitucionais (Regras Rígidas)

### Artigo 1º — Da Ausência de Transações Financeiras Online
1. O site **NÃO** realiza cobranças, pagamentos online, cálculo de frete automático ou gateways (Pix automatizado, cartão de crédito, boleto bancário, checkout fechado).
2. Não existe estado de "Pedido Pago" ou "Compra Concluída". Toda e qualquer negociação de valores, descontos de atacado, frete e pagamento ocorre de forma personalizada e direta no canal oficial do WhatsApp.
3. É expressamente proibido integrar SDKs de pagamento que induzam o usuário a erro de compra fechada.

### Artigo 2º — Da Integridade dos Dados e Proibição de Invenções
1. **Regra de Ouro:** Não inventar produtos, preços, prazos de entrega, avaliações/depoimentos falsos, garantias fictícias ou certificados não emitidos.
2. Toda informação que não tiver sido explicitamente entregue pelo cliente deve ser identificada com a marcação inequívoca `[PLACEHOLDER]`, isolada em arquivos próprios (`src/data/placeholders.ts`) para remoção sem efeito colateral.
3. Informações institucionais confirmadas e imutáveis:
   - Especializada em cabelos e mega hair.
   - Cabelos 100% humanos.
   - Mais de 10 anos de experiência.
   - Atendimento no atacado e no varejo.
   - Envio para todo o Brasil.

### Artigo 3º — Da Identidade Visual e Experiência Estética
1. A estética deve ser **minimalista, editorial e luxuosa**, inspirada em alta perfumaria e alta moda capilar, rejeitando qualquer visual genérico de template pronto.
2. A paleta é estritamente composta por: off-white, bege claro, champagne, dourado suave e marrom (tons de cabelo humano).
3. Todas as cores e medidas devem ser expostas como tokens reutilizáveis (`var(--color-...)` no Tailwind e CSS) para calibração rápida conforme o logotipo final.
4. Tipografia: Serifada refinada para títulos (Cormorant Garamond) e sem serifa de alta legibilidade para leitura (Inter).
5. Todas as microinterações e animações devem ser suaves e respeitar rigorosamente a preferência do usuário `prefers-reduced-motion`.

### Artigo 4º — Da Acessibilidade e Responsividade Universal
1. **Mobile-First Real:** O site deve ser totalmente operável com uma única mão em telas a partir de 360 px de largura.
2. Áreas de toque clicáveis (touch targets) devem respeitar a dimensão mínima de 44x44 px.
3. Foco visível (`:focus-visible`) para navegação por teclado. Drawers e modais devem aprisionar o foco (focus trap) e fechar na tecla `Escape`.
4. Contraste mínimo exigido: WCAG AA (mínimo de 4.5:1 para texto padrão e 3:1 para texto grande).

### Artigo 5º — Da Arquitetura e Segurança de Dados
1. Stack oficial: **Next.js (App Router) + TypeScript + Tailwind CSS + Supabase (Postgres, Auth, Storage) + Vercel**.
2. Rota `/admin` protegida com Row Level Security (RLS) no PostgreSQL do Supabase e validação server-side com cookies de sessão seguros. Ocultar botões no front-end não é considerado proteção.
3. Privacidade e LGPD: O site não coleta nem vende dados pessoais dos visitantes. Nenhum script rastreador invasivo sem consentimento prévio.
