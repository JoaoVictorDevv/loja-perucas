export interface CartItem {
  /**
   * Identificador único do item no carrinho:
   * Combinação determinística de `${productId}-${sortedSelectedVariations}`
   */
  id: string;
  productId: string;
  productSlug: string;
  productName: string;
  primaryImage: string;
  selectedVariations: Record<string, string>; // { "Comprimento": "60 cm", "Cor": "Castanho Iluminado" }
  quantity: number;
  unitPrice?: number | null; // Se preenchido no produto
  isAvailable?: boolean; // false se o produto for desativado ou removido do catálogo
}

export interface CartStorageState {
  version: number;
  items: CartItem[];
  updatedAt: string;
}
