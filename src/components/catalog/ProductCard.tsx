"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, ArrowRight, Check } from "lucide-react";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { trackConversionEvent } from "@/lib/analytics";

interface ProductCardProps {
  product: Product;
  priorityImage?: boolean;
}

export default function ProductCard({ product, priorityImage = false }: ProductCardProps) {
  const { addItem } = useCart();

  const hasRequiredVariations = product.variations.some((v) => v.isRequired);
  const primaryImg = product.images.find((img) => img.isPrimary) || product.images[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    if (hasRequiredVariations) {
      window.location.href = `/produto/${product.slug}`;
      return;
    }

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
    <article className="group relative flex flex-col overflow-hidden rounded-md border border-border-subtle bg-surface-card shadow-card hover:shadow-card-hover transition-all duration-300">
      {/* Imagem do Produto */}
      <Link
        href={`/produto/${product.slug}`}
        onClick={handleDetailsClick}
        className="relative aspect-[4/5] w-full overflow-hidden bg-surface-secondary"
        aria-label={`Ver detalhes de ${product.name}`}
      >
        {primaryImg ? (
          <Image
            src={primaryImg.url}
            alt={primaryImg.alt || product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={priorityImage}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-hair-400 text-sm">
            Sem foto
          </div>
        )}

        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.isFeatured && (
            <span className="rounded-sm bg-hair-900/90 backdrop-blur-xs px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-surface-primary">
              Destaque
            </span>
          )}
        </div>
      </Link>

      {/* Conteúdo do Card */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-1 flex items-center gap-2 text-[11px] font-medium uppercase tracking-wider text-hair-500">
          <span>{product.attributes.tipoCabelo || "Cabelo Humano do Sul"}</span>
          {product.attributes.comprimento && (
            <>
              <span>•</span>
              <span>{product.attributes.comprimento}</span>
            </>
          )}
        </div>

        <h3 className="font-serif text-lg font-medium text-hair-900 group-hover:text-gold transition-colors line-clamp-2 min-h-[3.25rem]">
          <Link href={`/produto/${product.slug}`} onClick={handleDetailsClick}>
            {product.name}
          </Link>
        </h3>

        <div className="mt-2 mb-4">
          {typeof product.price === "number" ? (
            <span className="text-base font-semibold text-hair-900">
              R$ {product.price.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </span>
          ) : (
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-gold bg-champagne-50 border border-gold-light/40 px-2.5 py-1 rounded">
              Valor sob consulta
            </span>
          )}
        </div>

        {product.features && product.features.length > 0 && (
          <ul className="mb-5 space-y-1.5 text-xs text-hair-600">
            {product.features.slice(0, 2).map((feat, idx) => (
              <li key={idx} className="flex items-center gap-1.5">
                <Check className="h-3 w-3 text-gold shrink-0" />
                <span className="line-clamp-1">{feat}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Ações */}
        <div className="mt-auto border-t border-border-subtle pt-3">
          {hasRequiredVariations ? (
            <Link
              href={`/produto/${product.slug}`}
              onClick={handleDetailsClick}
              className="touch-target flex w-full items-center justify-center gap-2 rounded-sm bg-hair-900 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-surface-primary transition-colors hover:bg-gold"
            >
              <span>Ver opções</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          ) : (
            <button
              onClick={handleQuickAdd}
              className="touch-target flex w-full items-center justify-center gap-1.5 rounded-sm bg-hair-900 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-surface-primary hover:bg-gold transition-colors"
              aria-label={`Adicionar ${product.name} ao carrinho`}
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Adicionar</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
