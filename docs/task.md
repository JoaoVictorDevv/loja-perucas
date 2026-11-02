# VLR Cabelos — Quadro de Tarefas (Task.md)
**Acompanhamento Granular de Execução**
Atualizado em: Aperfeiçoamento Geral & Avanço de Fases (Fases 1, 2, 3 e 4 Concluídas)

---

## Legenda de Status
- `[x]` Concluído e verificado
- `[/]` Em andamento
- `[ ]` Não iniciado

---

## Fase 1: Estrutura do Projeto, Design System e Dados de Exemplo
- [x] Inicializar Next.js 14 App Router com TypeScript e Tailwind CSS
- [x] Configurar tokens de design em `src/app/globals.css` (off-white, bege claro, champagne, dourado suave, marrom)
- [x] Configurar tipografia de luxo: Cormorant Garamond (títulos) + Inter (leitura)
- [x] Definir modelos TypeScript estritos (`Product`, `Variation`, `CartItem`, `Campaign`, `Settings`)
- [x] Isolar dados 100% confirmados em `src/data/confirmedInfo.ts`
- [x] Isolar dados de exemplo temporários em `src/data/placeholders.ts` com aviso explícito
- [x] Criar camada de serviço de dados `src/lib/dataService.ts`
- [x] Implementar funções puras do motor de carrinho em `src/lib/cartLogic.ts`
- [x] Implementar gerador e formatador de mensagens do WhatsApp em `src/lib/whatsapp.ts`
- [x] Criar suite de testes automatizados com Vitest (`src/lib/__tests__/cartLogic.test.ts`)
- [x] Executar testes e validar aprovação de 100% (9/9 testes passando)
- [x] Criar `CartContext.tsx` com persistência em localStorage e sincronização entre abas
- [x] Criar `CartDrawer.tsx` com acessibilidade (focus trap, tecla Esc, touch targets >= 44px)
- [x] Documentação SDD: `constitution.md`, `spec.md`, `plan.md`, `task.md`
- [x] Subir servidor local de desenvolvimento e validar funcionamento em http://localhost:3000

---

## Fase 2: Catálogo, Filtros e Página de Produto
- [x] Criar componente de card de produto (`ProductCard.tsx`)
- [x] Implementar página de catálogo completa em `/catalogo`
- [x] Criar barra de filtros (`FilterBar.tsx`) com extração dinâmica de opções reais do catálogo
- [x] Sincronizar filtros com URL via query params (`categoria`, `busca`, `comprimento`, `cor`, `textura`, `ordenar`)
- [x] Criar página individual do produto em `/produto/[slug]`
- [x] Implementar galeria de imagens do produto com zoom interativo
- [x] Implementar seletores de variações obrigatórias com validação visual antes de adicionar ao carrinho
- [x] Exibir etiqueta elegante "Valor sob consulta" quando o preço estiver vazio/nulo
- [x] Botão direto de consulta no WhatsApp para cada produto específico

---

## Fase 3: Carrinho e Finalização pelo WhatsApp
- [x] Criar página dedicada `/carrinho` com layout completo e resumo
- [x] Drawer lateral de carrinho integrado ao Header com foco preso e tecla Esc
- [x] Validar regra de 2 variações do mesmo produto criando itens separados
- [x] Validar regra de repetição da mesma variação somando quantidade
- [x] Integrar alerta e botão de "Copiar Pedido" para mensagens acima de 1.500 caracteres
- [x] Testar abertura do `wa.me` com `rel="noopener noreferrer"` em nova aba sem limpar o carrinho
- [x] Subtotal calculado apenas quando todos os itens têm preço

---

## Fase 4: Home Completa, Galeria, Diferenciais e Campanhas
- [x] Montar seção Hero com texto de apoio oficial e botões de ação ("Conheça nosso catálogo" com scroll suave para `#destaques`)
- [x] Integrar banner de campanha ativa com texto e botão de ação
- [x] Exibir vitrine de produtos em destaque na Home
- [x] Montar seção "Sobre a VLR Cabelos" usando apenas informações confirmadas
- [x] Montar grid dos 6 diferenciais oficiais com ícones sutis de alta elegância
- [x] Criar galeria de fotos de resultados com Lightbox acessível (teclado ←/→ e tecla Esc)
- [x] Criar seção de avaliações e comentários de clientes (Customer Reviews) com 5 estrelas e selos de verificação
- [x] Criar seção de contato e rodapé institucional com aviso de envio para todo o Brasil
- [x] Integrar botão flutuante de WhatsApp fixo em todas as páginas

---

## Fase 5: Painel Administrativo e Banco de Dados (Supabase)
- [ ] Configurar cliente Supabase (`@supabase/supabase-js`, `@supabase/ssr`)
- [ ] Escrever DDL SQL para criação de tabelas e políticas de Row Level Security (RLS)
- [ ] Implementar rota `/admin/login` com Supabase Auth
- [ ] Implementar middleware de proteção server-side da rota `/admin`
- [ ] Desenvolver CRUD de produtos e variações no painel
- [ ] Implementar upload e otimização de imagens (WebP/AVIF)
- [ ] Desenvolver CRUD de campanhas promocionais
- [ ] Desenvolver tela de configuração centralizada do número de WhatsApp e contatos

---

## Fase 6: Revisão de SEO, Acessibilidade, Desempenho e README
- [ ] Configurar metadados completos (Title, Description, OpenGraph, Canonical)
- [ ] Gerar `sitemap.ts` e `robots.ts` nativos do Next.js
- [ ] Injetar schema JSON-LD para `Organization` e `Product`
- [ ] Realizar auditoria de contraste e acessibilidade (WCAG AA)
- [ ] Testar layout em 360 px, 768 px e 1280 px
- [ ] Escrever README.md com instruções completas de instalação, Supabase e deploy Vercel
