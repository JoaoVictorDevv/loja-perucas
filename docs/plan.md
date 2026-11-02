# VLR Cabelos — Plano de Implementação (Plan.md)
**Roteiro Fases de Desenvolvimento e Gates de Validação**
Versão: 1.0.0

---

## Metodologia de Entrega por Fases
O desenvolvimento é executado rigorosamente em **6 Fases sequenciais**. Ao final de cada fase, é apresentado um resumo de entrega com roteiro de testes para validação e aprovação do cliente antes de prosseguir.

```mermaid
flowchart TD
    F1["Fase 1: Estrutura, Design System e Placeholders"] --> G1{"Aprovação Gate 1"}
    G1 --> F2["Fase 2: Catálogo, Filtros e Página de Produto"]
    F2 --> G2{"Aprovação Gate 2"}
    G2 --> F3["Fase 3: Carrinho e WhatsApp Engine (Testes)"]
    F3 --> G3{"Aprovação Gate 3"}
    G3 --> F4["Fase 4: Home Completa, Galeria e Campanhas"]
    F4 --> G4{"Aprovação Gate 4"}
    G4 --> F5["Fase 5: Painel Administrativo e Supabase"]
    F5 --> G5{"Aprovação Gate 5"}
    G5 --> F6["Fase 6: SEO, Acessibilidade, Performance e Deploy"]
```

---

## Detalhamento das Fases

### Fase 1: Estrutura do Projeto, Design System e Dados de Exemplo
- **Objetivo:** Estabelecer a fundação Next.js 14 App Router, o sistema de tokens de luxo (Tailwind + CSS variables), tipografia elegante (Cormorant Garamond + Inter), tipos TypeScript completos, isolamento de dados confirmados vs placeholders e suite de testes do motor de carrinho.
- **Entregáveis:**
  - Migração de projeto para Next.js 14 App Router e TypeScript.
  - Configuração de tokens: off-white, bege claro, champagne, dourado suave, marrom ébano.
  - Arquivos `src/data/confirmedInfo.ts` e `src/data/placeholders.ts`.
  - Motor de mensagens do WhatsApp (`src/lib/whatsapp.ts`) com testes unitários.
  - Motor de lógica pura de carrinho (`src/lib/cartLogic.ts`) com testes unitários em Vitest.
  - `CartContext.tsx` e `CartDrawer.tsx` funcionais.
  - Servidor local rodando em `http://localhost:3000`.
- **Gate de Validação:** Execução sem erros no terminal, testes passando com 100% de sucesso e visualização responsiva da base.

### Fase 2: Catálogo, Filtros e Página de Produto
- **Objetivo:** Construir a experiência completa de navegação do catálogo em `/catalogo` e a página individual em `/produto/[slug]`.
- **Entregáveis:**
  - `FilterBar.tsx`: Filtros dinâmicos por categoria, comprimento, cor e textura (apenas opções existentes no catálogo).
  - Sincronização bidirecional com a URL (query strings para compartilhamento de links).
  - `ProductCard.tsx`: Exibição de foto, nome, atributos, preço opcional ("Sob consulta") e botão inteligente (leva para detalhes se houver variações obrigatórias).
  - `/produto/[slug]`: Galeria com zoom, descrição rica, seletores de variações que habilitam o botão de adicionar apenas quando preenchidos e seletor de quantidade.
- **Gate de Validação:** Filtros combináveis alteram a listagem corretamente, produtos com variações obrigatórias bloqueiam adição sem seleção.

### Fase 3: Carrinho e Finalização pelo WhatsApp
- **Objetivo:** Refinar a experiência completa do carrinho e a geração do pedido para o WhatsApp.
- **Entregáveis:**
  - Página dedicada `/carrinho` com resumo completo.
  - Drawer do carrinho integrado no Header global.
  - Testes automatizados cobrindo:
    1. Duas variações do mesmo produto gerando dois itens separados.
    2. Adição repetida da mesma variação somando quantidade.
    3. Persistência em recarregamento e sincronização entre abas.
    4. Formatação de quebras de linha e acentuação no wa.me.
    5. Proteção de limite de 1.500 caracteres com botão de cópia.
- **Gate de Validação:** Pedido formatado perfeitamente no WhatsApp em dispositivo real ou web.

### Fase 4: Home Completa, Galeria, Diferenciais e Campanhas
- **Objetivo:** Desenvolver a experiência de impacto visual da vitrine da marca.
- **Entregáveis:**
  - Hero com chamadas e botões oficiais ("Conheça nosso catálogo" e "Fale conosco pelo WhatsApp").
  - Banner de campanha ativa e produtos associados com selo.
  - Vitrine de produtos em destaque na home.
  - Seção "Sobre a VLR Cabelos" estritamente com os dados confirmados.
  - Grid de 6 diferenciais com ícones sutis de alta elegância.
  - Galeria de resultados com Lightbox modal acessível (navegação por teclado e foco preso).
  - Seção de contato e rodapé completo.
  - Botão flutuante de WhatsApp fixo em todas as páginas.
- **Gate de Validação:** Navegação fluida em 360 px, 768 px e 1280 px; nenhum dado inventado na página inicial.

### Fase 5: Painel Administrativo e Banco de Dados (Supabase)
- **Objetivo:** Fornecer autonomia de gestão para a VLR Cabelos atualizar produtos, campanhas e número de WhatsApp sem tocar em código.
- **Entregáveis:**
  - Configuração do Supabase (tabelas: `products`, `categories`, `campaigns`, `settings`).
  - Scripts SQL de migração e Row Level Security (RLS).
  - Autenticação segura via Supabase Auth na rota `/admin`.
  - CRUD completo de produtos com upload de fotos (redimensionamento e WebP) e variações.
  - Edição do número de WhatsApp e links de contato centralizados.
  - Painel simples e 100% responsivo para uso pelo celular.
- **Gate de Validação:** Alteração do número de WhatsApp no painel reflete imediatamente em todos os botões do site sem deploy; rota admin rejeita usuários não autenticados no servidor.

### Fase 6: Revisão de SEO, Acessibilidade, Desempenho e README
- **Objetivo:** Polimento final, auditoria de qualidade e documentação de entrega.
- **Entregáveis:**
  - Metadados Open Graph, sitemap.xml e robots.txt.
  - Dados estruturados JSON-LD (`Organization` e `Product`).
  - Auditoria Lighthouse (Score >85 no mobile, >95 em Acessibilidade e SEO).
  - README.md completo com guia passo a passo para deploy na Vercel e criação de administrador no Supabase.
- **Gate de Validação:** Aprovação final e checklist de critérios de aceite 100% ticado.
