/**
 * Os dois públicos do site e o objetivo de cada jornada.
 *
 * - Varejo: a cliente final escolhe o cabelo e pede o orçamento no WhatsApp.
 * - Atacado: salões e profissionais pedem a tabela de atacado no WhatsApp.
 *
 * Todos os textos usam apenas informações confirmadas (src/data/confirmedInfo.ts).
 */
export const WHATSAPP_MESSAGES = {
  general:
    "Olá! Estou no site da VLR Cabelos e gostaria de tirar uma dúvida sobre os cabelos humanos do Sul.",
  retail:
    "Olá! Quero um orçamento de cabelo humano do Sul para mim. Pode me ajudar a escolher?",
  retailFestive:
    "Olá! Quero ficar linda para as festas de fim de ano. Pode me ajudar a escolher o cabelo humano do Sul ideal para mim?",
  wholesale:
    "Olá! Sou profissional da beleza e gostaria de receber a tabela de atacado da VLR Cabelos.",
} as const;

export const AUDIENCE_PATHS = {
  retail: {
    href: "/varejo",
    label: "Para você",
    title: "Para você",
    description: "Escolha seu cabelo humano do Sul e receba o orçamento pelo WhatsApp.",
    cta: "Escolher meu cabelo",
  },
  wholesale: {
    href: "/atacado",
    label: "Atacado",
    title: "Para salões e profissionais",
    description: "Lotes de cabelo humano do Sul no atacado, com tabela enviada pelo WhatsApp.",
    cta: "Pedir tabela de atacado",
  },
} as const;

/** Categorias apresentadas como linhas de produto (slugs iguais aos do catálogo). */
export const PRODUCT_LINES = [
  {
    slug: "cabelos-do-sul-naturais",
    name: "Naturais do Sul",
    note: "Virgens, em tons castanhos",
    image: "/images/products/cabelo-do-sul-virgem-castanho.png",
  },
  {
    slug: "loiros-do-sul",
    name: "Loiros do Sul",
    note: "Loiro e morena iluminada",
    image: "/images/products/cabelo-do-sul-loiro-perolado.png",
  },
  {
    slug: "fita-adesiva-cabelo-do-sul",
    name: "Na fita adesiva",
    note: "Preparado para mega hair",
    image: "/images/products/cabelo-do-sul-fita-morena-iluminada.png",
  },
  {
    slug: "nanocapsulas-queratina-cabelo-do-sul",
    name: "Na queratina",
    note: "Mechas com queratina",
    image: "/images/products/cabelo-do-sul-nanocapsulas-queratina.png",
  },
  {
    slug: "ondulados-cacheados-do-sul",
    name: "Ondulados e cacheados",
    note: "Ondas e cachos 3A/3B",
    image: "/images/products/cabelo-do-sul-cacheado-3a-3b.png",
  },
] as const;
