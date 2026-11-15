import { describe, expect, it } from "vitest";
import { PLACEHOLDER_CATEGORIES, PLACEHOLDER_PRODUCTS } from "../placeholders";

describe("Integridade do catálogo de cabelos do Sul", () => {
  it("mantém todos os produtos vinculados a categorias existentes", () => {
    const categorySlugs = new Set(PLACEHOLDER_CATEGORIES.map((category) => category.slug));
    PLACEHOLDER_PRODUCTS.forEach((product) => {
      expect(categorySlugs.has(product.category)).toBe(true);
    });
  });

  it("declara Cabelo Humano do Sul como origem de todos os produtos", () => {
    PLACEHOLDER_PRODUCTS.forEach((product) => {
      expect(product.attributes.tipoCabelo).toBe("Cabelo Humano do Sul");
      expect(`${product.name} ${product.description} ${product.features.join(" ")}`).toMatch(/Sul/i);
    });
  });

  it("não mantém origens incompatíveis no catálogo", () => {
    const catalogText = JSON.stringify({
      categories: PLACEHOLDER_CATEGORIES,
      products: PLACEHOLDER_PRODUCTS,
    });
    expect(catalogText).not.toMatch(/russo|russa|europeu/i);
  });
});
