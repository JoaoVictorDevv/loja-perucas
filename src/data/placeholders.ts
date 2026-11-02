/**
 * ============================================================================
 * [ATENÇÃO - DADOS DE EXEMPLO / PLACEHOLDER]
 * ============================================================================
 * Todos os dados contidos neste arquivo são ESTRITAMENTE TEMPORÁRIOS e servem
 * apenas para desenvolvimento, layout e testes funcionais (fase 1 a 4).
 *
 * Conforme instrução:
 * - Nenhum preço, depoimento ou produto fictício deve ser tratado como real.
 * - Este arquivo foi isolado para ser fácil de desativar ou apagar assim que
 *   o cliente fornecer o catálogo oficial e as credenciais do Supabase.
 * ============================================================================
 */

import { Product, Category } from "@/types/product";
import { Campaign } from "@/types/campaign";
import { SiteSettings } from "@/types/settings";

export const PLACEHOLDER_SETTINGS: SiteSettings = {
  // Número Oficial confirmado do Instagram @val.cherrii: (21) 99714-3058
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5521997143058",
  whatsappDefaultMessage: "Olá! Gostaria de tirar uma dúvida sobre os cabelos da VLR Cabelos.",
  instagramUrl: "https://www.instagram.com/val.cherrii",
  instagramHandle: "@val.cherrii",
  companyName: "VLR Cabelos",
  tagline: "Cabelos humanos selecionados, mega hair e transformação.",
  shippingNotice: "Envio para todo o Brasil",
  confirmedExperience: "Mais de 10 anos de experiência",
};

export const PLACEHOLDER_CATEGORIES: Category[] = [
  {
    id: "cat-1",
    slug: "cabelo-brasileiro",
    name: "Cabelo Brasileiro do Sul",
    description: "Cabelos virgens e selecionados, pontas cheias e textura sedosa.",
    order: 1,
  },
  {
    id: "cat-2",
    slug: "cabelo-russo-europeu",
    name: "Cabelo Russo / Europeu",
    description: "Fios finos, ultra sedosos e claros, ideais para loiros e morenas iluminadas.",
    order: 2,
  },
  {
    id: "cat-3",
    slug: "mega-hair-fita-adesiva",
    name: "Mega Hair Fita Adesiva",
    description: "Aplicação invisível, confortável e de rápida manutenção.",
    order: 3,
  },
  {
    id: "cat-4",
    slug: "mega-hair-queratina",
    name: "Mega Hair Nanocápsulas e Queratina",
    description: "Fios soltos preparados em mechas finas para máxima distribuição.",
    order: 4,
  },
  {
    id: "cat-5",
    slug: "cacheados-ondulados",
    name: "Cabelos Ondulados e Cacheados",
    description: "Curvaturas naturais definidas, volume e balanço impecável.",
    order: 5,
  },
];

export const PLACEHOLDER_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    slug: "cabelo-brasileiro-virgem-castanho-escuro",
    name: "Cabelo Brasileiro do Sul Virgem - Castanho",
    category: "cabelo-brasileiro",
    description:
      "Cabelo 100% humano brasileiro do sul, de altíssima qualidade, com fios virgens selecionados individualmente. Cutículas alinhadas na mesma direção, proporcionando brilho natural, maciez e caimento impecável. Aceita coloração e descoloração por profissional.",
    features: [
      "100% Cabelo Humano Brasileiro do Sul",
      "Fios virgens e cutículas 100% alinhadas",
      "Pontas densas e cheias de cima a baixo",
      "Sem mistura de fibras sintéticas ou pelos",
      "Indicado para qualquer método de mega hair",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80",
        alt: "Cabelo Brasileiro do Sul Virgem Castanho - Mecha de luxo",
        isPrimary: true,
      },
      {
        url: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1200&q=80",
        alt: "Detalhe da textura e maciez do cabelo brasileiro virgem",
      },
      {
        url: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
        alt: "Movimento natural das pontas do cabelo brasileiro",
      },
    ],
    variations: [
      {
        id: "var-comp",
        name: "Comprimento",
        isRequired: true,
        options: [
          { id: "comp-50", label: "50 cm", value: "50 cm" },
          { id: "comp-60", label: "60 cm", value: "60 cm" },
          { id: "comp-70", label: "70 cm", value: "70 cm" },
        ],
      },
      {
        id: "var-cor",
        name: "Tonalidade",
        isRequired: true,
        options: [
          { id: "cor-castanho-esc", label: "Castanho Escuro Virgem", value: "Castanho Escuro" },
          { id: "cor-castanho-med", label: "Castanho Médio Natural", value: "Castanho Médio" },
        ],
      },
      {
        id: "var-textura",
        name: "Textura",
        isRequired: false,
        options: [
          { id: "text-liso", label: "Liso Natural", value: "Liso" },
          { id: "text-ondulado", label: "Levemente Ondulado", value: "Ondulado" },
        ],
      },
    ],
    attributes: {
      comprimento: "50 a 70 cm",
      cor: "Castanho Natural",
      textura: "Liso / Ondulado",
      tipoCabelo: "Brasileiro do Sul",
    },
    status: "active",
    isFeatured: true,
    price: null, // Sob consulta
    createdAt: "2026-01-10T10:00:00Z",
  },
  {
    id: "prod-2",
    slug: "cabelo-russo-loiro-perolado-premium",
    name: "Cabelo Russo Loiro Perolado Premium",
    category: "cabelo-russo-europeu",
    description:
      "Fios nobres de origem russa, descoloridos cuidadosamente em processo lento para manter a elasticidade, brilho cristalino e toque sedoso. Ideal para quem busca um loiro puro de alto impacto.",
    features: [
      "100% Cabelo Humano Russo",
      "Processo de clareamento suave e sem danos à fibra",
      "Cutículas seladas com brilho perolado",
      "Sedosidade incomparável ao toque",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=1200&q=80",
        alt: "Cabelo Russo Loiro Perolado Premium em mechas longas",
        isPrimary: true,
      },
      {
        url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80",
        alt: "Fios loiros em close mostrando caimento natural",
      },
    ],
    variations: [
      {
        id: "var-comp",
        name: "Comprimento",
        isRequired: true,
        options: [
          { id: "comp-55", label: "55 cm", value: "55 cm" },
          { id: "comp-65", label: "65 cm", value: "65 cm" },
          { id: "comp-75", label: "75 cm", value: "75 cm" },
        ],
      },
      {
        id: "var-cor",
        name: "Nuance do Loiro",
        isRequired: true,
        options: [
          { id: "cor-perolado", label: "Loiro Pérola", value: "Loiro Pérola" },
          { id: "cor-champagne", label: "Loiro Champagne", value: "Loiro Champagne" },
          { id: "cor-dourado", label: "Loiro Dourado Suave", value: "Loiro Dourado" },
        ],
      },
    ],
    attributes: {
      comprimento: "55 a 75 cm",
      cor: "Loiro Pérola / Champagne",
      textura: "Liso Sedoso",
      tipoCabelo: "Russo / Europeu",
    },
    status: "active",
    isFeatured: true,
    price: null, // Sob consulta
    createdAt: "2026-01-12T10:00:00Z",
  },
  {
    id: "prod-3",
    slug: "mega-hair-fita-adesiva-morena-iluminada",
    name: "Mega Hair Fita Adesiva - Morena Iluminada",
    category: "mega-hair-fita-adesiva",
    description:
      "Kit de mechas com fita invisível ultrafina de poliuretano com nanotecnologia. Permite prender o cabelo sem marcar e distribui o peso homogeneamente para preservar a saúde dos fios originais.",
    features: [
      "Base de micropele ultrafina e flexível",
      "Fita adesiva hipoalergênica de fixação prolongada",
      "Efeito Morena Iluminada em degradê suave",
      "Reutilizável na manutenção com nova fita",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1200&q=80",
        alt: "Mega Hair Fita Adesiva Morena Iluminada aplicada com efeito natural",
        isPrimary: true,
      },
      {
        url: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1200&q=80",
        alt: "Detalhe do degradê e brilho das mechas iluminadas",
      },
    ],
    variations: [
      {
        id: "var-comp",
        name: "Comprimento",
        isRequired: true,
        options: [
          { id: "comp-50", label: "50 cm", value: "50 cm" },
          { id: "comp-60", label: "60 cm", value: "60 cm" },
        ],
      },
      {
        id: "var-tonalidade",
        name: "Efeito Iluminação",
        isRequired: true,
        options: [
          { id: "tom-mel", label: "Toffee & Mel", value: "Mel Dourado" },
          { id: "tom-avelã", label: "Avelã & Caramelo", value: "Avelã Caramelo" },
        ],
      },
      {
        id: "var-qtd-faixas",
        name: "Quantidade de Peças",
        isRequired: true,
        options: [
          { id: "faixas-20", label: "Kit 20 Peças (Meia Cabeça)", value: "20 Peças" },
          { id: "faixas-40", label: "Kit 40 Peças (Cabeça Cheia)", value: "40 Peças" },
        ],
      },
    ],
    attributes: {
      comprimento: "50 e 60 cm",
      cor: "Morena Iluminada (Mel/Avelã)",
      textura: "Liso com movimento",
      tipoCabelo: "Cabelo Humano Selecionado",
    },
    status: "active",
    isFeatured: true,
    price: null, // Sob consulta
    createdAt: "2026-01-15T10:00:00Z",
  },
  {
    id: "prod-4",
    slug: "cabelo-ondulado-natural-brasileiro",
    name: "Cabelo Ondulado Natural - Brasileiro do Sul",
    category: "cacheados-ondulados",
    description:
      "Ondas naturais elegantes com balanço fluido. Fios encorpados e hidratados, perfeitos para quem deseja volume equilibrado sem aspecto pesado.",
    features: [
      "100% Cabelo Humano Natural",
      "Ondulação natural sem química de permanente",
      "Cutículas intactas de alta durabilidade",
      "Pode ser escovado ou mantido ondulado após lavagem",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=1200&q=80",
        alt: "Cabelo Ondulado Natural com brilho e curvatura suave",
        isPrimary: true,
      },
      {
        url: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
        alt: "Movimento do cabelo ondulado castanho",
      },
    ],
    variations: [
      {
        id: "var-comp",
        name: "Comprimento",
        isRequired: true,
        options: [
          { id: "comp-55", label: "55 cm", value: "55 cm" },
          { id: "comp-65", label: "65 cm", value: "65 cm" },
        ],
      },
      {
        id: "var-cor",
        name: "Cor",
        isRequired: true,
        options: [
          { id: "cor-castanho", label: "Castanho Natural", value: "Castanho Natural" },
          { id: "cor-chocolate", label: "Chocolate Quente", value: "Chocolate" },
        ],
      },
    ],
    attributes: {
      comprimento: "55 a 65 cm",
      cor: "Castanho / Chocolate",
      textura: "Ondulado Natural",
      tipoCabelo: "Brasileiro do Sul",
    },
    status: "active",
    isFeatured: true,
    price: null,
    createdAt: "2026-01-18T10:00:00Z",
  },
  {
    id: "prod-5",
    slug: "mega-hair-nanocapsulas-queratina-virgem",
    name: "Mega Hair Nanocápsulas de Queratina - Virgem",
    category: "mega-hair-queratina",
    description:
      "Mechas pré-moldadas em queratina italiana de alta aderência. Cápsulas minúsculas e transparentes que se camuflam totalmente no couro cabeludo.",
    features: [
      "Queratina italiana legítima que não esfarela",
      "Pontas seladas mecha a mecha com precisão",
      "Liberdade total para penteados presos",
      "Longa duração com manutenções periódicas",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1200&q=80",
        alt: "Mechas de Queratina Italiana Virgem para aplicação de mega hair",
        isPrimary: true,
      },
      {
        url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80",
        alt: "Textura dos fios de queratina em close",
      },
    ],
    variations: [
      {
        id: "var-comp",
        name: "Comprimento",
        isRequired: true,
        options: [
          { id: "comp-50", label: "50 cm", value: "50 cm" },
          { id: "comp-60", label: "60 cm", value: "60 cm" },
          { id: "comp-70", label: "70 cm", value: "70 cm" },
        ],
      },
      {
        id: "var-cor",
        name: "Cor",
        isRequired: true,
        options: [
          { id: "cor-preto", label: "Preto Natural", value: "Preto Natural" },
          { id: "cor-castanho", label: "Castanho Escuro", value: "Castanho Escuro" },
          { id: "cor-loiro", label: "Loiro Dourado", value: "Loiro Dourado" },
        ],
      },
      {
        id: "var-gramas",
        name: "Gramatura do Pacote",
        isRequired: true,
        options: [
          { id: "peso-100", label: "100g (Aprox. 100 mechas)", value: "100 gramas" },
          { id: "peso-150", label: "150g (Aprox. 150 mechas)", value: "150 gramas" },
          { id: "peso-200", label: "200g (Aprox. 200 mechas)", value: "200 gramas" },
        ],
      },
    ],
    attributes: {
      comprimento: "50 a 70 cm",
      cor: "Diversas tonalidades",
      textura: "Liso Sedoso",
      tipoCabelo: "Cabelo 100% Humano Selecionado",
    },
    status: "active",
    isFeatured: false,
    price: null,
    createdAt: "2026-01-20T10:00:00Z",
  },
  {
    id: "prod-6",
    slug: "cabelo-cacheado-definido-castanho",
    name: "Cabelo Cacheado Definido 3A/3B - Castanho",
    category: "cacheados-ondulados",
    description:
      "Cachos definidos e nutridos, com curvatura 3A/3B natural. Volume deslumbrante com toque macio e cutículas protegidas.",
    features: [
      "100% Cabelo Humano",
      "Curvatura viva com alta retenção de umidade",
      "Sem ressecamento nas pontas",
      "Ideal para técnicas de nó italiano, fita ou mechas soltas",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
        alt: "Cabelo Cacheado Definido Castanho com brilho exuberante",
        isPrimary: true,
      },
    ],
    variations: [
      {
        id: "var-comp",
        name: "Comprimento",
        isRequired: true,
        options: [
          { id: "comp-50", label: "50 cm", value: "50 cm" },
          { id: "comp-60", label: "60 cm", value: "60 cm" },
        ],
      },
      {
        id: "var-cor",
        name: "Cor",
        isRequired: true,
        options: [
          { id: "cor-cast-escuro", label: "Castanho Escuro", value: "Castanho Escuro" },
          { id: "cor-cast-claro", label: "Castanho Claro", value: "Castanho Claro" },
        ],
      },
    ],
    attributes: {
      comprimento: "50 e 60 cm",
      cor: "Castanho",
      textura: "Cacheado 3A/3B",
      tipoCabelo: "Humano Natural",
    },
    status: "active",
    isFeatured: false,
    price: null,
    createdAt: "2026-01-22T10:00:00Z",
  },
];

export const PLACEHOLDER_CAMPAIGN: Campaign = {
  id: "camp-especial-atendimento",
  title: "Atendimento Exclusivo para Profissionais e Salões",
  subtitle: "Condições Especiais no Atacado e Varejo",
  text: "Garanta cabelos humanos de primeira linha com atendimento consultivo direto pelo WhatsApp. Enviamos com segurança para todo o Brasil.",
  desktopImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1600&q=80",
  mobileImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
  buttonText: "Solicitar Tabela no WhatsApp",
  buttonLink: "/catalogo",
  isActive: true,
  priority: 10,
  taggedProductIds: ["prod-1", "prod-2"],
};

export const PLACEHOLDER_GALLERY_RESULTS = [
  {
    id: "res-1",
    imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=80",
    caption: "Alongamento com Cabelo Brasileiro do Sul Virgem - 60cm",
  },
  {
    id: "res-2",
    imageUrl: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=1000&q=80",
    caption: "Transformação com Loiro Russo Perolado - 65cm",
  },
  {
    id: "res-3",
    imageUrl: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1000&q=80",
    caption: "Mega Hair Fita Adesiva Efeito Morena Iluminada",
  },
  {
    id: "res-4",
    imageUrl: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=1000&q=80",
    caption: "Preenchimento de pontas e volume com ondulação natural",
  },
  {
    id: "res-5",
    imageUrl: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1000&q=80",
    caption: "Distribuição impecável com nanocápsulas de queratina",
  },
  {
    id: "res-6",
    imageUrl: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1000&q=80",
    caption: "Cachos naturais definidos com movimento e leveza",
  },
];

export interface CustomerReview {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  rating: number;
  text: string;
  verified: boolean;
  date: string;
  productMentioned?: string;
}

/**
 * [PLACEHOLDER - SERÁ SUBSTITUÍDO PELOS DEPOIMENTOS REAIS DO INSTAGRAM @val.cherrii]
 */
export const PLACEHOLDER_REVIEWS: CustomerReview[] = [
  {
    id: "rev-1",
    name: "Mariana Souza",
    role: "Especialista em Mega Hair • São Paulo - SP",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    text: "Trabalho com aplicação de mega hair há 8 anos e encontrar um fornecedor sério de cabelo brasileiro do sul virgem sempre foi o maior desafio do meu salão. Os fios da VLR Cabelos são impecáveis: cutículas preservadas na mesma direção e pontas cheias de verdade. Minhas clientes elogiam o brilho e a naturalidade todos os dias!",
    verified: true,
    date: "Há 2 semanas",
    productMentioned: "Cabelo Brasileiro do Sul Virgem",
  },
  {
    id: "rev-2",
    name: "Juliana Peixoto",
    role: "Cliente Varejo • Rio de Janeiro - RJ",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    text: "Comprei o mega hair de fita adesiva para o meu próprio uso. O caimento ficou perfeito, super discreto e com movimento levinho! O atendimento da Val no WhatsApp foi atencioso demais: ela me ajudou a escolher a nuance exata e o pacote chegou super rápido aqui no Rio.",
    verified: true,
    date: "Há 1 mês",
    productMentioned: "Mega Hair Fita Adesiva",
  },
  {
    id: "rev-3",
    name: "Carla Mendes",
    role: "Proprietária de Studio • Belo Horizonte - MG",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    text: "Compro no atacado com a VLR Cabelos para abastecer meu salão. Os lotes vêm impecavelmente limpos, com peso exato e fios selecionados sem mistura. O envio para Minas Gerais é rápido e seguro. Uma parceria de confiança que transformou nosso faturamento!",
    verified: true,
    date: "Há 3 semanas",
    productMentioned: "Atendimento no Atacado",
  },
  {
    id: "rev-4",
    name: "Fernanda Linhares",
    role: "Colorista Profissional • Curitiba - PR",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    text: "O loiro russo perolado é simplesmente espetacular. Fios finos, toque macio de seda e descoloração uniforme sem quebra na fibra. Já fiz vários pedidos consecutivos e o padrão de qualidade sempre se mantém no topo. Recomendo de olhos fechados!",
    verified: true,
    date: "Há 1 mês",
    productMentioned: "Cabelo Russo Loiro Perolado",
  },
];
