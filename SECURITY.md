# Segurança

## Controles ativos

- Next.js e dependências mantidos sem vulnerabilidades conhecidas pelo `npm audit`.
- Content Security Policy e headers contra clickjacking, MIME sniffing e vazamento de referrer.
- Otimizador de imagens limitado ao domínio e ao caminho usados pelo catálogo.
- IDs de analytics validados antes de serem interpolados em scripts.
- Pixels de analytics bloqueados por padrão e carregados somente após consentimento explícito.
- Dados do carrinho armazenados no navegador são tratados como não confiáveis, limitados e reconciliados com o catálogo.
- Parâmetros de busca, quantidades, textos, slugs e links dinâmicos têm validação e limites.
- Nenhuma credencial privada é necessária no frontend.

## Limites do frontend

O carrinho é apenas uma lista para solicitar orçamento pelo WhatsApp. Nenhum preço, estoque ou autorização de pagamento deve ser confiado ao navegador. Se futuramente houver checkout, área administrativa ou gravação de pedidos, as regras de preço, estoque, autenticação, autorização e rate limiting deverão ser implementadas e verificadas no servidor.

## Rotina recomendada

Execute antes de cada publicação:

```bash
npm audit
npm test
npm run typecheck
npm run build
```

Não faça commit de arquivos `.env.local`, chaves, tokens ou credenciais de serviço.
