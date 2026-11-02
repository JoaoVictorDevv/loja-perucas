# VLR Cabelos — Especificação Técnica (Spec.md)
**Documentação Arquitetural e Funcional do Sistema**
Versão: 1.0.0 — Stack: Next.js 14 (App Router) + TypeScript + Tailwind CSS + Supabase

---

## 1. Visão Geral da Arquitetura

O sistema é construído como uma aplicação web moderna com renderização híbrida (Server Components para SEO e performance, Client Components para interações de carrinho e filtros dinâmicos).

```
                      ┌────────────────────────────────────────┐
                      │             Cliente Web               │
                      │   (Mobile 360px+ / Tablet / Desktop)   │
                      └──────────────────┬─────────────────────┘
                                         │
             ┌───────────────────────────┼───────────────────────────┐
             ▼                           ▼                           ▼
    ┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
    │  Vitrine Home   │         │    Catálogo     │         │   Carrinho &    │
    │ & Campanhas     │         │   com Filtros   │         │ WhatsApp Engine │
    └─────────────────┘         └─────────────────┘         └────────┬────────┘
             │                           │                           │
             ▼                           ▼                           ▼
    ┌─────────────────────────────────────────────┐         ┌─────────────────┐
    │   Data Service Layer (Fallback + Supabase)  │         │  wa.me Protocol │
    └──────────────────────┬──────────────────────┘         │ (encodeURI safe)│
                           │                                └─────────────────┘
                           ▼
    ┌─────────────────────────────────────────────┐
    │          Supabase Postgres & Auth           │
    │   (Produtos, Variações, Campanhas, Config)  │
    └─────────────────────────────────────────────┘
```

---

## 2. Modelos de Dados (TypeScript & Postgres)

### 2.1. Product (Produto)
```typescript
interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  images: { url: string; alt: string; isPrimary?: boolean }[];
  variations: ProductVariation[];
  attributes: Record<string, string>;
  status: 'active' | 'inactive';
  isFeatured: boolean;
  price?: number | null; // null = "Sob consulta"
  createdAt?: string;
  updatedAt?: string;
}
```

### 2.2. ProductVariation (Variações Obrigatórias e Opcionais)
```typescript
interface ProductVariation {
  id: string;
  name: string; // Ex: "Comprimento", "Nuance da Cor", "Gramatura"
  isRequired: boolean;
  options: {
    id: string;
    label: string;
    value: string;
    available?: boolean;
  }[];
}
```

### 2.3. CartItem (Item de Carrinho Determinístico)
O item é identificado pela fórmula:
$$\text{id} = \text{productId} + \text{"\_\_"} + \text{sorted}(\text{variationKey} : \text{variationValue})$$
Isso garante que duas combinações idênticas somem quantidade, enquanto variações distintas (ex: mesmo cabelo em 50cm vs 70cm) tornem-se linhas separadas no carrinho.

### 2.4. Campaign (Campanha Promocional Dinâmica)
```typescript
interface Campaign {
  id: string;
  title: string;
  subtitle?: string;
  text?: string;
  desktopImage: string;
  mobileImage?: string;
  buttonText?: string;
  buttonLink?: string;
  startDate?: string;
  endDate?: string;
  isActive: boolean;
  priority?: number;
  taggedProductIds?: string[];
}
```

### 2.5. SiteSettings (Configurações Gerais Centralizadas)
```typescript
interface SiteSettings {
  whatsappNumber: string; // Formato E.164: "5511999999999"
  whatsappDefaultMessage: string;
  instagramUrl: string;
  instagramHandle: string;
  companyName: string;
  tagline: string;
  contactEmail?: string;
  shippingNotice: string;
  confirmedExperience: string;
}
```

---

## 3. Especificação do Fluxo de Carrinho e WhatsApp

### 3.1. Persistência e Versionamento
- Chave no localStorage: `vlr_cart_data_v1`
- Versão atual do esquema: `1`
- Se o usuário tiver um carrinho salvo com produtos posteriormente desativados ou excluídos, a função `reconcileCartWithCatalog()` marca o item como indisponível sem travar a interface.
- Sincronização entre abas: listener de evento de janela `window.addEventListener('storage', ...)`.

### 3.2. Formato Padronizado da Mensagem de Orçamento
A mensagem segue a formatação exata definida na especificação:
```text
Olá! Gostaria de solicitar um orçamento dos seguintes produtos:

*Meu pedido — VLR Cabelos*

1. [Nome do Produto]
   - Comprimento: 60 cm
   - Cor: Castanho
   - Quantidade: 2 unidades

2. [Segundo Produto]
   - Comprimento: 50 cm
   - Quantidade: 1 unidade

Gostaria de receber informações sobre disponibilidade e valores.
Aguardo o atendimento!
```

### 3.3. Proteção de Limite de URL (URL Length Cap)
- Limite seguro estabelecido: **1.500 caracteres**.
- Se a mensagem codificada ultrapassar o limite, a interface exibe um painel de alerta amigável com botão **"Copiar Texto do Pedido"** (via `navigator.clipboard`) e link direto para iniciar a conversa no WhatsApp, instruindo o usuário a colar o pedido copiado.

---

## 4. Estrutura de Rotas e Navegação

| Rota | Descrição | Comportamento |
| :--- | :--- | :--- |
| `/` | Landing Page Comercial | Hero institucional, banner de campanha, vitrine em destaque, diferenciais confirmados, galeria de resultados e contato |
| `/catalogo` | Catálogo Geral | Lista filtrável por categoria, atributos reais, busca por texto e ordenação persistida na query string |
| `/produto/[slug]` | Detalhe do Produto | Galeria com zoom, especificações técnicas completas, seletores de variação obrigatória e seletor de quantidade |
| `/carrinho` | Resumo de Pedido | Página dedicada do carrinho com visualização desktop/mobile e finalização |
| `/admin` | Painel Administrativo | Rota autenticada via Supabase Auth para CRUD de produtos, campanhas e configurações |

---

## 5. Critérios de Acessibilidade e Performance
- Suporte estrito a `prefers-reduced-motion` no CSS.
- Navegação fluida via teclado: foco visível com anel dourado (`outline: 2px solid var(--color-gold)` com `outline-offset: 3px`).
- Alturas e larguras de toque móvel de pelo menos `44px x 44px`.
- Imagens otimizadas com `next/image` especificando dimensões e prioridade em `hero`.
