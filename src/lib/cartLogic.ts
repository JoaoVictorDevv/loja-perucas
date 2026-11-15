import { CartItem, CartStorageState } from "@/types/cart";
import { Product } from "@/types/product";
import {
  isAllowedRemoteImage,
  isSafeProductSlug,
  sanitizePlainText,
} from "./security";

export const CART_STORAGE_KEY = "vlr_cart_data_v1";
export const CURRENT_CART_VERSION = 1;
export const MAX_CART_ITEMS = 50;
export const MAX_ITEM_QUANTITY = 99;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function sanitizeVariations(value: unknown): Record<string, string> {
  if (!isRecord(value)) return {};
  return Object.fromEntries(
    Object.entries(value)
      .slice(0, 10)
      .map(([key, option]) => [sanitizePlainText(key, 40), sanitizePlainText(option, 80)])
      .filter(([key, option]) => key && option)
  );
}

function sanitizeStoredItem(value: unknown): CartItem | null {
  if (!isRecord(value)) return null;
  const productId = sanitizePlainText(value.productId, 80);
  const productName = sanitizePlainText(value.productName, 120);
  const productSlug = value.productSlug;
  if (!productId || !productName || !isSafeProductSlug(productSlug)) return null;

  const selectedVariations = sanitizeVariations(value.selectedVariations);
  const quantityValue = typeof value.quantity === "number" ? value.quantity : 1;
  const quantity = Math.min(MAX_ITEM_QUANTITY, Math.max(1, Math.trunc(quantityValue)));

  return {
    id: generateCartItemId(productId, selectedVariations),
    productId,
    productSlug,
    productName,
    primaryImage: isAllowedRemoteImage(value.primaryImage) ? value.primaryImage : "",
    selectedVariations,
    quantity: Number.isFinite(quantity) ? quantity : 1,
    unitPrice: null,
    isAvailable: value.isAvailable !== false,
  };
}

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
      quantity: Math.min(MAX_ITEM_QUANTITY, existing.quantity + (newItem.quantity || 1)),
      isAvailable: true,
    };
    return updated;
  }

  if (currentItems.length >= MAX_CART_ITEMS) return currentItems;

  return [
    ...currentItems,
    {
      ...newItem,
      id: itemId,
      quantity: Math.min(MAX_ITEM_QUANTITY, newItem.quantity > 0 ? Math.trunc(newItem.quantity) : 1),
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
  if (!Number.isFinite(quantity) || quantity < 1) return currentItems;
  const safeQuantity = Math.min(MAX_ITEM_QUANTITY, Math.trunc(quantity));
  return currentItems.map((item) =>
    item.id === itemId ? { ...item, quantity: safeQuantity } : item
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
    const variationsAreValid = !!product && product.variations.every((variation) => {
      const selected = item.selectedVariations[variation.name];
      if (!selected) return !variation.isRequired;
      return variation.options.some(
        (option) => option.value === selected && option.available !== false
      );
    });
    const isNowAvailable = !!product && product.status === "active" && variationsAreValid;

    if (!isNowAvailable) {
      hasUnavailable = true;
    }

    if (!product) {
      return { ...item, isAvailable: false, unitPrice: null };
    }

    const canonicalVariations = Object.fromEntries(
      product.variations
        .map((variation): [string, string] | null => {
          const selected = item.selectedVariations[variation.name];
          const validOption = variation.options.find(
            (option) => option.value === selected && option.available !== false
          );
          return validOption ? [variation.name, validOption.value] : null;
        })
        .filter((entry): entry is [string, string] => entry !== null)
    );
    const primaryImage = product.images.find((image) => image.isPrimary) || product.images[0];

    return {
      ...item,
      id: generateCartItemId(product.id, canonicalVariations),
      productSlug: product.slug,
      productName: product.name,
      primaryImage: primaryImage?.url || "",
      selectedVariations: canonicalVariations,
      isAvailable: isNowAvailable,
      unitPrice: product.price ?? null,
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
        return state.items.slice(0, MAX_CART_ITEMS).map(sanitizeStoredItem).filter((item): item is CartItem => item !== null);
      }
    } else if (Array.isArray(parsed)) {
      // Fallback para arrays simples
      return parsed.slice(0, MAX_CART_ITEMS).map(sanitizeStoredItem).filter((item): item is CartItem => item !== null);
    }
  } catch (err) {
    console.error("Erro ao decodificar carrinho do localStorage:", err);
  }
  return [];
}
