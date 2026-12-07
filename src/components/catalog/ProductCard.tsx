"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { trackConversionEvent } from "@/lib/analytics";

interface ProductCardProps {
  product: Product;
  priorityImage?: boolean;
}

/**
 * Cartão de produto: foto grande, nome, comprimento e "sob consulta".
 * Funciona em duas colunas no celular. Produtos com opções obrigatórias levam
 * à página do produto; os demais podem ser adicionados direto ao pedido.
 */
export default function ProductCard({ product, priorityImage = false }: ProductCardProps) {
  const { addItem } = useCart();

  const hasRequiredVariations = product.variations.some((v) => v.isRequired);
  const primaryImg = product.images.find((img) => img.isPrimary) || product.images[0];
  const href = `/produto/${product.slug}`;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      productId: product.id,
      productSlug: product.slug,
      productName: product.name,
      primaryImage: primaryImg?.url || "",
      selectedVariations: {},
      quantity: 1,
      unitPrice: product.price,
    });
    trackConversionEvent("AddToCart", {
      product_id: product.id,
      product_name: product.name,
      price: product.price || "sob_consulta",
    });
  };

  const handleDetailsClick = () => {
    trackConversionEvent("ViewContent", {
      product_id: product.id,
      product_name: product.name,
    });
  };

  return (
    <article className="group relative flex flex-col">
      <Link
        href={href}
        onClick={handleDetailsClick}
        className="relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-champagne-100"
        aria-label={`Ver ${product.name}`}
      >
        {primaryImg ? (
          <Image
            src={primaryImg.url}
            alt={primaryImg.alt || product.name}
            fill
            sizes="(max-width: 1024px) 50vw, 25vw"
            priority={priorityImage}
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-hair-400">Sem foto</div>
        )}
      </Link>

      {!hasRequiredVariations && (
        <button
          onClick={handleQuickAdd}
          className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-hair-900 shadow-card backdrop-blur-sm transition-colors hover:bg-hair-900 hover:text-white"
          aria-label={`Adicionar ${product.name} ao pedido`}
        >
          <Plus className="h-5 w-5" />
        </button>
      )}

      <div className="mt-4 flex flex-1 flex-col">
        {product.attributes.comprimento && (
          <p className="text-[13px] text-hair-500">{product.attributes.comprimento}</p>
        )}
        <h3 className="mt-1 text-[15px] font-medium leading-snug text-hair-900 sm:text-base">
          <Link href={href} onClick={handleDetailsClick} className="hover:underline hover:underline-offset-4">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm text-hair-600">
          {typeof product.price === "number"
            ? `R$ ${product.price.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`
            : "Valor sob consulta"}
        </p>
      </div>
    </article>
  );
}
