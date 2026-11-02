import { CartItem, CartStorageState } from "@/types/cart";
import { Product } from "@/types/product";

export const CART_STORAGE_KEY = "vlr_cart_data_v1";
export const CURRENT_CART_VERSION = 1;

/**
 * Cria a chave determinística para identificar um item no carrinho:
 * Combina o ID do produto com as variações ordenadas alfabeticamente.
 */
export function generateCartItemId(
  productId: string,
  selectedVariations: Record<string, string>
): string {
  const sortedEntries = Object.entries(selectedVariations || {}).sort(([a], [b]) =>
    a.localeCompare(b)
  );
  const variationPart = sortedEntries.map(([k, v]) => `${k}:${v}`).join("|");
  return variationPart ? `${productId}__${variationPart}` : productId;
}

/**
 * Adiciona um item ao carrinho ou incrementa se já existir com a mesma combinação de variações.
 */
export function addItemToCart(
  currentItems: CartItem[],
  newItem: Omit<CartItem, "id">
): CartItem[] {
  const itemId = generateCartItemId(newItem.productId, newItem.selectedVariations);
  const existingIndex = currentItems.findIndex((item) => item.id === itemId);

  if (existingIndex > -1) {
    const updated = [...currentItems];
    const existing = updated[existingIndex];
    updated[existingIndex] = {
      ...existing,
      quantity: existing.quantity + (newItem.quantity || 1),
      isAvailable: true,
    };
    return updated;
  }

  return [
    ...currentItems,
    {
      ...newItem,
      id: itemId,
      quantity: newItem.quantity > 0 ? newItem.quantity : 1,
      isAvailable: true,
    },
  ];
}

/**
 * Altera a quantidade de um item existente (mínimo 1).
 */
export function updateItemQuantity(
  currentItems: CartItem[],
  itemId: string,
  quantity: number
): CartItem[] {
  if (quantity < 1) return currentItems;
  return currentItems.map((item) =>
    item.id === itemId ? { ...item, quantity } : item
  );
}

/**
 * Remove um item do carrinho pelo id gerado.
 */
export function removeItemFromCart(currentItems: CartItem[], itemId: string): CartItem[] {
  return currentItems.filter((item) => item.id !== itemId);
}

/**
 * Calcula o total de unidades no carrinho (usado no badge do header).
 */
export function calculateTotalCount(items: CartItem[]): number {
  return items.reduce((acc, item) => acc + (item.quantity || 0), 0);
}

/**
 * Verifica se todos os itens do carrinho possuem preço numérico válido e calcula o subtotal.
 * Se ao menos um item tiver preço ausente/null ("Sob consulta"), retorna null.
 */
export function calculateSubtotalIfAvailable(items: CartItem[]): number | null {
  if (items.length === 0) return 0;
  
  for (const item of items) {
    if (typeof item.unitPrice !== "number" || isNaN(item.unitPrice)) {
      return null;
    }
  }

  return items.reduce(
    (total, item) => total + (item.unitPrice as number) * item.quantity,
    0
  );
}

/**
 * Revalida itens do carrinho contra a lista de produtos ativos.
 * Se um produto foi desativado ou excluído, marca `isAvailable: false`.
 */
export function reconcileCartWithCatalog(
  items: CartItem[],
  activeProducts: Product[]
): { updatedItems: CartItem[]; hasUnavailableItems: boolean } {
  let hasUnavailable = false;
  const activeMap = new Map(activeProducts.map((p) => [p.id, p]));

  const updatedItems = items.map((item) => {
    const product = activeMap.get(item.productId);
    const isNowAvailable = !!product && product.status === "active";

    if (!isNowAvailable && item.isAvailable !== false) {
      hasUnavailable = true;
    }

    return {
      ...item,
      isAvailable: isNowAvailable,
      unitPrice: product?.price ?? item.unitPrice,
    };
  });

  return { updatedItems, hasUnavailableItems: hasUnavailable };
}

/**
 * Carrega e valida o estado salvo no localStorage tratando versionamento.
 */
export function parseCartStorage(rawJson: string | null): CartItem[] {
  if (!rawJson) return [];
  try {
    const parsed = JSON.parse(rawJson);
    // Validação de formato versionado
    if (parsed && typeof parsed === "object" && Array.isArray(parsed.items)) {
      const state = parsed as CartStorageState;
      if (state.version === CURRENT_CART_VERSION) {
        return state.items;
      }
    } else if (Array.isArray(parsed)) {
      // Fallback para arrays simples
      return parsed;
    }
  } catch (err) {
    console.error("Erro ao decodificar carrinho do localStorage:", err);
  }
  return [];
}
