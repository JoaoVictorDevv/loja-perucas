import { describe, it, expect } from "vitest";
import {
  addItemToCart,
  updateItemQuantity,
  removeItemFromCart,
  calculateTotalCount,
  calculateSubtotalIfAvailable,
  generateCartItemId,
  parseCartStorage,
  reconcileCartWithCatalog,
} from "../cartLogic";
import { buildWhatsAppCartMessage, generateWhatsAppOrderLink } from "../whatsapp";
import { Product } from "@/types/product";
import type { CartItem } from "../../types/cart";

describe("Cart Business Logic (Pure Functions)", () => {
  it("creates deterministic ID based on sorted variations", () => {
    const id1 = generateCartItemId("prod-1", { Cor: "Castanho", Comprimento: "60 cm" });
    const id2 = generateCartItemId("prod-1", { Comprimento: "60 cm", Cor: "Castanho" });
    expect(id1).toBe(id2);
    expect(id1).toBe("prod-1__Comprimento:60 cm|Cor:Castanho");
  });

  it("splits identical products with different variations into distinct cart items", () => {
    let cart = addItemToCart([], {
      productId: "prod-1",
      productSlug: "cabelo-do-sul",
      productName: "Cabelo do Sul",
      primaryImage: "img1.jpg",
      selectedVariations: { Comprimento: "50 cm", Cor: "Castanho" },
      quantity: 1,
    });

    // Add same product with different variation
    cart = addItemToCart(cart, {
      productId: "prod-1",
      productSlug: "cabelo-do-sul",
      productName: "Cabelo do Sul",
      primaryImage: "img1.jpg",
      selectedVariations: { Comprimento: "70 cm", Cor: "Castanho" },
      quantity: 1,
    });

    expect(cart.length).toBe(2);
    expect(calculateTotalCount(cart)).toBe(2);
  });

  it("sums quantity when adding the exact same variation combination", () => {
    let cart = addItemToCart([], {
      productId: "prod-1",
      productSlug: "cabelo-do-sul",
      productName: "Cabelo do Sul",
      primaryImage: "img1.jpg",
      selectedVariations: { Comprimento: "60 cm", Cor: "Castanho" },
      quantity: 2,
    });

    cart = addItemToCart(cart, {
      productId: "prod-1",
      productSlug: "cabelo-do-sul",
      productName: "Cabelo do Sul",
      primaryImage: "img1.jpg",
      selectedVariations: { Comprimento: "60 cm", Cor: "Castanho" },
      quantity: 3,
    });

    expect(cart.length).toBe(1);
    expect(cart[0].quantity).toBe(5);
    expect(calculateTotalCount(cart)).toBe(5);
  });

  it("updates item quantity with minimum 1 limit", () => {
    let cart = addItemToCart([], {
      productId: "prod-1",
      productSlug: "cabelo-do-sul",
      productName: "Cabelo do Sul",
      primaryImage: "img1.jpg",
      selectedVariations: {},
      quantity: 2,
    });

    const itemId = cart[0].id;
    cart = updateItemQuantity(cart, itemId, 4);
    expect(cart[0].quantity).toBe(4);

    // Quantity < 1 should not reduce
    cart = updateItemQuantity(cart, itemId, 0);
    expect(cart[0].quantity).toBe(4);
  });

  it("removes item from cart", () => {
    let cart = addItemToCart([], {
      productId: "prod-1",
      productSlug: "cabelo-do-sul",
      productName: "Cabelo do Sul",
      primaryImage: "img1.jpg",
      selectedVariations: {},
      quantity: 1,
    });

    expect(cart.length).toBe(1);
    cart = removeItemFromCart(cart, cart[0].id);
    expect(cart.length).toBe(0);
  });

  it("calculates subtotal only if all items have price, otherwise returns null", () => {
    const cartWithPrices = [
      {
        id: "1",
        productId: "p1",
        productSlug: "p1",
        productName: "Item 1",
        primaryImage: "img.jpg",
        selectedVariations: {},
        quantity: 2,
        unitPrice: 500,
      },
      {
        id: "2",
        productId: "p2",
        productSlug: "p2",
        productName: "Item 2",
        primaryImage: "img.jpg",
        selectedVariations: {},
        quantity: 1,
        unitPrice: 300,
      },
    ];

    expect(calculateSubtotalIfAvailable(cartWithPrices)).toBe(1300);

    const cartWithNullPrice = [
      ...cartWithPrices,
      {
        id: "3",
        productId: "p3",
        productSlug: "p3",
        productName: "Item Sob Consulta",
        primaryImage: "img.jpg",
        selectedVariations: {},
        quantity: 1,
        unitPrice: null,
      },
    ];

    expect(calculateSubtotalIfAvailable(cartWithNullPrice)).toBeNull();
  });

  it("flags unavailable products when catalog reconciles", () => {
    const cart = [
      {
        id: "p1",
        productId: "p1",
        productSlug: "p1",
        productName: "Produto 1",
        primaryImage: "img.jpg",
        selectedVariations: {},
        quantity: 1,
      },
      {
        id: "p2",
        productId: "p2",
        productSlug: "p2",
        productName: "Produto 2",
        primaryImage: "img.jpg",
        selectedVariations: {},
        quantity: 1,
      },
    ];

    const catalog: Product[] = [
      {
        id: "p1",
        slug: "p1",
        name: "Produto 1",
        category: "cat",
        description: "desc",
        features: [],
        images: [],
        variations: [],
        attributes: {},
        status: "active",
        isFeatured: true,
      },
      // p2 was deleted or inactive
    ];

    const { updatedItems, hasUnavailableItems } = reconcileCartWithCatalog(cart, catalog);
    expect(hasUnavailableItems).toBe(true);
    expect(updatedItems.find((i) => i.id === "p1")?.isAvailable).toBe(true);
    expect(updatedItems.find((i) => i.id === "p2")?.isAvailable).toBe(false);
  });

  it("restores canonical product fields and rejects invalid variations", () => {
    const cart: CartItem[] = [{
      id: "tampered",
      productId: "p1",
      productSlug: "slug-adulterado",
      productName: "Nome adulterado",
      primaryImage: "https://images.unsplash.com/photo-falsa",
      selectedVariations: { Comprimento: "999 cm", CampoExtra: "malicioso" },
      quantity: 1,
      unitPrice: 0.01,
    }];
    const catalog: Product[] = [{
      id: "p1",
      slug: "produto-oficial",
      name: "Produto Oficial",
      category: "cat",
      description: "desc",
      features: [],
      images: [{ url: "https://images.unsplash.com/photo-oficial", alt: "Oficial", isPrimary: true }],
      variations: [{
        id: "comprimento",
        name: "Comprimento",
        isRequired: true,
        options: [{ id: "60", label: "60 cm", value: "60 cm" }],
      }],
      attributes: {},
      status: "active",
      isFeatured: true,
      price: 500,
    }];

    const result = reconcileCartWithCatalog(cart, catalog);
    expect(result.hasUnavailableItems).toBe(true);
    expect(result.updatedItems[0]).toMatchObject({
      productSlug: "produto-oficial",
      productName: "Produto Oficial",
      primaryImage: "https://images.unsplash.com/photo-oficial",
      selectedVariations: {},
      unitPrice: 500,
      isAvailable: false,
    });
  });
});

describe("WhatsApp Message Formatting", () => {
  it("formats cart message matching exact required template", () => {
    const items: CartItem[] = [
      {
        id: "item-1",
        productId: "p1",
        productSlug: "cabelo-sul",
        productName: "Cabelo do Sul",
        primaryImage: "img.jpg",
        selectedVariations: {
          Comprimento: "60 cm",
          Cor: "Castanho",
        },
        quantity: 2,
      },
      {
        id: "item-2",
        productId: "p2",
        productSlug: "mega-hair",
        productName: "Mega Hair Fita Adesiva",
        primaryImage: "img.jpg",
        selectedVariations: {
          Comprimento: "50 cm",
        },
        quantity: 1,
      },
    ];

    const msg = buildWhatsAppCartMessage(items);

    expect(msg).toContain("Olá! Gostaria de solicitar um orçamento dos seguintes cabelos do Sul:");
    expect(msg).toContain("*Meu pedido — VLR Cabelos*");
    expect(msg).toContain("1. Cabelo do Sul");
    expect(msg).toContain("   - Comprimento: 60 cm");
    expect(msg).toContain("   - Cor: Castanho");
    expect(msg).toContain("   - Quantidade: 2 unidades");
    expect(msg).toContain("2. Mega Hair Fita Adesiva");
    expect(msg).toContain("   - Comprimento: 50 cm");
    expect(msg).toContain("   - Quantidade: 1 unidade");
    expect(msg).toContain("Gostaria de receber informações sobre disponibilidade e valores.");
    expect(msg).toContain("Aguardo o atendimento!");
  });

  it("handles URL generation and respects character limits", () => {
    const items: CartItem[] = [
      {
        id: "item-1",
        productId: "p1",
        productSlug: "p1",
        productName: "Cabelo Humano",
        primaryImage: "img.jpg",
        selectedVariations: { Comprimento: "60 cm" },
        quantity: 1,
      },
    ];

    const result = generateWhatsAppOrderLink("+55 (11) 99999-9999", items);
    expect(result.url).toContain("https://wa.me/5511999999999?text=");
    expect(result.isOverLimit).toBe(false);
  });
});

describe("Cart Storage Security", () => {
  it("rejects malformed items and strips untrusted prices", () => {
    const raw = JSON.stringify({
      version: 1,
      items: [
        {
          productId: "prod-1",
          productSlug: "produto-seguro",
          productName: "Produto Seguro",
          primaryImage: "javascript:alert(1)",
          selectedVariations: { Cor: "Castanho" },
          quantity: 999999,
          unitPrice: 0.01,
        },
        {
          productId: "evil",
          productSlug: "javascript:alert(1)",
          productName: "Inválido",
          quantity: 1,
        },
      ],
    });

    const result = parseCartStorage(raw);
    expect(result).toHaveLength(1);
    expect(result[0].quantity).toBe(99);
    expect(result[0].unitPrice).toBeNull();
    expect(result[0].primaryImage).toBe("");
  });

  it("limits the number of restored items", () => {
    const items = Array.from({ length: 80 }, (_, index) => ({
      productId: `prod-${index}`,
      productSlug: `produto-${index}`,
      productName: `Produto ${index}`,
      primaryImage: "",
      selectedVariations: {},
      quantity: 1,
    }));

    expect(parseCartStorage(JSON.stringify({ version: 1, items }))).toHaveLength(50);
  });
});
