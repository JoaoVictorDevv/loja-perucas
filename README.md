# VLR Cabelos

Catálogo em Next.js para apresentação de cabelos humanos e montagem de uma lista de orçamento enviada pelo WhatsApp.

O site não realiza pagamentos, não coleta dados de cartão, não confirma preços e não cria pedidos em um backend. O conteúdo do carrinho é apenas uma conveniência local para a conversa com a consultora.

## Requisitos

- Node.js 20.9 ou superior
- npm

## Desenvolvimento

```bash
npm install
npm run dev
```

A aplicação fica disponível em `http://localhost:3000`.

## Validação

```bash
npm audit
npm test
npm run typecheck
npm run build
```

## Variáveis públicas

Copie `.env.example` para `.env.local` e preencha apenas os identificadores públicos necessários. Variáveis com o prefixo `NEXT_PUBLIC_` são incorporadas ao JavaScript enviado ao navegador e nunca devem conter segredos.

## Segurança

Consulte [SECURITY.md](SECURITY.md) para os controles ativos, limites do frontend e rotina recomendada antes da publicação.

## Pastas legadas

As pastas `legacy` e `legacy-aurora-vite` são referências históricas e não fazem parte do build atual. Não devem ser publicadas como arquivos estáticos nem usadas como base para decisões de segurança da aplicação em produção.
