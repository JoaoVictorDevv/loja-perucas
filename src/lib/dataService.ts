import { Product, Category } from "@/types/product";
import { Campaign } from "@/types/campaign";
import { SiteSettings } from "@/types/settings";
import {
  PLACEHOLDER_SETTINGS,
  PLACEHOLDER_CATEGORIES,
  PLACEHOLDER_PRODUCTS,
  PLACEHOLDER_CAMPAIGN,
  PLACEHOLDER_REVIEWS,
  CustomerReview,
} from "@/data/placeholders";

export type { CustomerReview };

export interface FilterOptions {
  categorySlug?: string;
  featuredOnly?: boolean;
  search?: string;
  length?: string;
  color?: string;
  texture?: string;
  sortBy?: "featured" | "newest" | "name_asc";
}

export interface CatalogFilterMetadata {
  lengths: string[];
  colors: string[];
  textures: string[];
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const envWhatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  return {
    ...PLACEHOLDER_SETTINGS,
    whatsappNumber: envWhatsapp || PLACEHOLDER_SETTINGS.whatsappNumber,
  };
}

export async function getCategories(): Promise<Category[]> {
  return PLACEHOLDER_CATEGORIES.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export async function getAllActiveProducts(): Promise<Product[]> {
  return PLACEHOLDER_PRODUCTS.filter((p) => p.status === "active");
}

export async function getCatalogFilterMetadata(): Promise<CatalogFilterMetadata> {
  const products = await getAllActiveProducts();
  const lengthsSet = new Set<string>();
  const colorsSet = new Set<string>();
  const texturesSet = new Set<string>();

  products.forEach((p) => {
    // Variações de comprimento
    const compVar = p.variations.find((v) =>
      v.name.toLowerCase().includes("comprimento")
    );
    if (compVar) {
      compVar.options.forEach((opt) => lengthsSet.add(opt.value));
    } else if (p.attributes.comprimento) {
      lengthsSet.add(p.attributes.comprimento);
    }

    // Variações de tonalidade/cor
    const corVar = p.variations.find(
      (v) =>
        v.name.toLowerCase().includes("cor") ||
        v.name.toLowerCase().includes("tonalidade") ||
        v.name.toLowerCase().includes("nuance")
    );
    if (corVar) {
      corVar.options.forEach((opt) => colorsSet.add(opt.value));
    } else if (p.attributes.cor) {
      colorsSet.add(p.attributes.cor);
    }

    // Variações de textura
    const textVar = p.variations.find((v) =>
      v.name.toLowerCase().includes("textura")
    );
    if (textVar) {
      textVar.options.forEach((opt) => texturesSet.add(opt.value));
    } else if (p.attributes.textura) {
      texturesSet.add(p.attributes.textura);
    }
  });

  return {
    lengths: Array.from(lengthsSet).sort(),
    colors: Array.from(colorsSet).sort(),
    textures: Array.from(texturesSet).sort(),
  };
}

export async function getProducts(options?: FilterOptions): Promise<Product[]> {
  let list = [...PLACEHOLDER_PRODUCTS].filter((p) => p.status === "active");

  if (options?.featuredOnly) {
    list = list.filter((p) => p.isFeatured);
  }

  if (options?.categorySlug && options.categorySlug !== "todas") {
    list = list.filter((p) => p.category === options.categorySlug);
  }

  if (options?.search && options.search.trim() !== "") {
    const q = options.search.toLowerCase().trim().slice(0, 100);
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.features.some((f) => f.toLowerCase().includes(q)) ||
        (p.attributes.tipoCabelo && p.attributes.tipoCabelo.toLowerCase().includes(q))
    );
  }

  if (options?.length && options.length !== "todos") {
    const target = options.length.toLowerCase();
    list = list.filter((p) => {
      const compVar = p.variations.find((v) =>
        v.name.toLowerCase().includes("comprimento")
      );
      if (compVar) {
        return compVar.options.some((opt) => opt.value.toLowerCase() === target);
      }
      return p.attributes.comprimento?.toLowerCase().includes(target);
    });
  }

  if (options?.color && options.color !== "todas") {
    const target = options.color.toLowerCase();
    list = list.filter((p) => {
      const corVar = p.variations.find(
        (v) =>
          v.name.toLowerCase().includes("cor") ||
          v.name.toLowerCase().includes("tonalidade") ||
          v.name.toLowerCase().includes("nuance")
      );
      if (corVar) {
        return corVar.options.some((opt) => opt.value.toLowerCase() === target);
      }
      return p.attributes.cor?.toLowerCase().includes(target);
    });
  }

  if (options?.texture && options.texture !== "todas") {
    const target = options.texture.toLowerCase();
    list = list.filter((p) => {
      const textVar = p.variations.find((v) =>
        v.name.toLowerCase().includes("textura")
      );
      if (textVar) {
        return textVar.options.some((opt) => opt.value.toLowerCase() === target);
      }
      return p.attributes.textura?.toLowerCase().includes(target);
    });
  }

  // Ordenação
  const sort = options?.sortBy || "featured";
  if (sort === "name_asc") {
    list.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === "newest") {
    list.sort(
      (a, b) =>
        new Date(b.createdAt || "").getTime() - new Date(a.createdAt || "").getTime()
    );
  } else {
    // Destaque primeiro
    list.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
  }

  return list;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const product = PLACEHOLDER_PRODUCTS.find((p) => p.slug === slug);
  return product || null;
}

export async function getRelatedProducts(
  currentProductId: string,
  category: string,
  limit = 3
): Promise<Product[]> {
  const all = await getAllActiveProducts();
  return all
    .filter((p) => p.id !== currentProductId && p.category === category)
    .slice(0, limit);
}

export async function getActiveCampaign(): Promise<Campaign | null> {
  if (PLACEHOLDER_CAMPAIGN.isActive) {
    return PLACEHOLDER_CAMPAIGN;
  }
  return null;
}

export async function getCustomerReviews(): Promise<CustomerReview[]> {
  return PLACEHOLDER_REVIEWS;
}
