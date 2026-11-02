export interface VariationOption {
  id: string;
  label: string;
  value: string;
  available?: boolean;
}

export interface ProductVariation {
  id: string;
  name: string; // Ex: "Comprimento", "Cor", "Textura", "Método de Aplicação"
  isRequired: boolean;
  options: VariationOption[];
}

export interface ProductImage {
  url: string;
  alt: string;
  isPrimary?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  features: string[]; // Características (ex: "Pontas cheias", "Sem química", "Cutículas alinhadas")
  images: ProductImage[];
  variations: ProductVariation[];
  attributes: {
    comprimento?: string;
    cor?: string;
    textura?: string;
    tipoCabelo?: string;
    [key: string]: string | undefined;
  };
  status: 'active' | 'inactive';
  isFeatured: boolean; // Destaque na Home
  price?: number | null; // Opcional. Se null ou undefined, exibe "Sob consulta"
  createdAt?: string;
  updatedAt?: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description?: string;
  order?: number;
}
