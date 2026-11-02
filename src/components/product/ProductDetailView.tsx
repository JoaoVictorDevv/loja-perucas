"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Plus,
  Minus,
  ShoppingBag,
  Truck,
  ShieldCheck,
  Sparkles,
  ChevronRight,
  ZoomIn,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/common/Icons";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { generateGeneralWhatsAppLink } from "@/lib/whatsapp";
import { PLACEHOLDER_SETTINGS } from "@/data/placeholders";

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailView({
  product,
  relatedProducts,
}: ProductDetailViewProps) {
  const { addItem } = useCart();

  // Imagem ativa na galeria
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  // Variações selecionadas (nomeVariação -> valorEscolhido)
  const [selectedVariations, setSelectedVariations] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    // Se a variação tiver apenas 1 opção, pré-seleciona
    product.variations.forEach((v) => {
      if (v.options.length === 1) {
        initial[v.name] = v.options[0].value;
      }
    });
    return initial;
  });

  const [quantity, setQuantity] = useState(1);
  const [showValidationError, setShowValidationError] = useState(false);

  // Validação: todas as variações obrigatórias foram selecionadas?
  const requiredVariations = product.variations.filter((v) => v.isRequired);
  const isAllRequiredSelected = requiredVariations.every(
    (v) => selectedVariations[v.name] && selectedVariations[v.name].trim() !== ""
  );

  const handleSelectVariation = (variationName: string, value: string) => {
    setSelectedVariations((prev) => ({
      ...prev,
      [variationName]: value,
    }));
    setShowValidationError(false);
  };

  const handleAddToCart = () => {
    if (!isAllRequiredSelected) {
      setShowValidationError(true);
      return;
    }

    const primaryImg = product.images[selectedImageIndex] || product.images[0];

    addItem({
      productId: product.id,
      productSlug: product.slug,
      productName: product.name,
      primaryImage: primaryImg?.url || "",
      selectedVariations,
      quantity,
      unitPrice: product.price,
    });
  };

  const currentImage = product.images[selectedImageIndex] || product.images[0];

  const productWaLink = generateGeneralWhatsAppLink(
    PLACEHOLDER_SETTINGS.whatsappNumber,
    `Olá! Gostaria de tirar uma dúvida sobre o produto "${product.name}" que vi no site da VLR Cabelos.`
  );

  return (
    <div className="space-y-16">
      {/* Breadcrumbs */}
      <nav aria-label="Navegação estrutural" className="text-xs text-hair-500">
        <ol className="flex items-center space-x-2">
          <li>
            <Link href="/" className="hover:text-gold transition-colors">
              Início
            </Link>
          </li>
          <li>
            <ChevronRight className="h-3 w-3 text-hair-400" />
          </li>
          <li>
            <Link href="/catalogo" className="hover:text-gold transition-colors">
              Catálogo
            </Link>
          </li>
          <li>
            <ChevronRight className="h-3 w-3 text-hair-400" />
          </li>
          <li className="text-hair-800 font-medium truncate max-w-xs" aria-current="page">
            {product.name}
          </li>
        </ol>
      </nav>

      {/* Grid Principal: Galeria & Painel de Compra */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Coluna da Galeria (Esquerda) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Imagem Principal com Zoom */}
          <div
            className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-border-subtle bg-surface-secondary shadow-card cursor-zoom-in"
            onClick={() => setIsZoomed(!isZoomed)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && setIsZoomed(!isZoomed)}
            aria-label="Clique para alternar o zoom da foto"
          >
            {currentImage ? (
              <Image
                src={currentImage.url}
                alt={currentImage.alt || product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className={`object-cover transition-transform duration-500 ${
                  isZoomed ? "scale-150" : "scale-100"
                }`}
              />
            ) : (
              <div className="h-full w-full flex items-center justify-center text-hair-400">
                Sem foto disponível
              </div>
            )}

            <div className="absolute bottom-4 right-4 rounded-full bg-surface-primary/80 backdrop-blur-xs p-2 text-hair-800 shadow-sm">
              <ZoomIn className="h-4 w-4" />
            </div>

            {product.isFeatured && (
              <div className="absolute top-4 left-4">
                <span className="rounded-sm bg-hair-900/90 backdrop-blur-xs px-3 py-1 text-xs font-semibold uppercase tracking-wider text-surface-primary">
                  Destaque Especial
                </span>
              </div>
            )}
          </div>

          {/* Miniaturas (Thumbnails) */}
          {product.images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedImageIndex(idx);
                    setIsZoomed(false);
                  }}
                  className={`touch-target relative aspect-square h-20 w-20 shrink-0 overflow-hidden rounded-md border-2 transition-all ${
                    selectedImageIndex === idx
                      ? "border-gold shadow-sm"
                      : "border-border-subtle opacity-70 hover:opacity-100"
                  }`}
                  aria-label={`Ver foto ${idx + 1}`}
                >
                  <Image
                    src={img.url}
                    alt={img.alt || `Foto miniatura ${idx + 1}`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Coluna de Detalhes e Seleção de Variações (Direita) */}
        <div className="lg:col-span-5 flex flex-col space-y-6">
          {/* Categoria e Tagline */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">
              <Sparkles className="h-3.5 w-3.5" />
              <span>100% Cabelo Humano Selecionado</span>
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-hair-900 font-medium tracking-tight">
              {product.name}
            </h1>

            {/* Preço ou Sob Consulta */}
            <div className="pt-2">
              {typeof product.price === "number" ? (
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-3xl font-semibold text-hair-900">
                    R$ {product.price.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                  </span>
                  <span className="text-xs text-hair-500">unidade</span>
                </div>
              ) : (
                <div className="inline-block rounded-md border border-gold-light/40 bg-champagne-50 px-3.5 py-1.5 text-sm font-semibold uppercase tracking-wider text-gold">
                  Valor sob consulta via WhatsApp
                </div>
              )}
            </div>
          </div>

          <p className="text-sm text-hair-600 font-light leading-relaxed">
            {product.description}
          </p>

          {/* Seletores de Variações */}
          {product.variations.length > 0 && (
            <div className="space-y-5 pt-2 border-t border-border-subtle">
              {product.variations.map((variation) => {
                const currentSelected = selectedVariations[variation.name];
                return (
                  <div key={variation.id} className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold uppercase tracking-wider text-hair-800">
                        {variation.name}
                        {variation.isRequired && (
                          <span className="text-amber-700 ml-1" title="Obrigatório">
                            *
                          </span>
                        )}
                      </span>
                      {currentSelected && (
                        <span className="text-hair-600 font-medium">
                          Selecionado: <strong>{currentSelected}</strong>
                        </span>
                      )}
                    </div>

                    {/* Pílulas de Opções */}
                    <div className="flex flex-wrap gap-2">
                      {variation.options.map((option) => {
                        const isChosen = currentSelected === option.value;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() =>
                              handleSelectVariation(variation.name, option.value)
                            }
                            className={`touch-target rounded-sm px-4 py-2 text-xs font-semibold transition-all ${
                              isChosen
                                ? "bg-hair-900 text-surface-primary shadow-sm border border-hair-900"
                                : "bg-surface-secondary text-hair-800 border border-border-subtle hover:border-gold hover:bg-champagne-100"
                            }`}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {/* Alerta de Variação Obrigatória Não Selecionada */}
              {showValidationError && (
                <p className="rounded bg-red-50 p-3 text-xs font-medium text-red-700 border border-red-200">
                  Por favor, selecione todas as variações obrigatórias antes de adicionar ao pedido.
                </p>
              )}
            </div>
          )}

          {/* Seletor de Quantidade + Botão Adicionar ao Pedido */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-4">
              {/* Contador de Quantidade */}
              <div className="flex items-center rounded-sm border border-border-strong bg-surface-primary">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  className="touch-target h-12 w-12 text-hair-700 hover:bg-champagne-100 disabled:opacity-30 disabled:hover:bg-transparent"
                  aria-label="Diminuir quantidade"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="px-4 text-sm font-semibold text-hair-900 min-w-[32px] text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="touch-target h-12 w-12 text-hair-700 hover:bg-champagne-100"
                  aria-label="Aumentar quantidade"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              {/* Botão Adicionar ao Carrinho */}
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!isAllRequiredSelected}
                className="touch-target flex-1 flex items-center justify-center gap-2 rounded-sm bg-hair-900 px-6 py-4 text-sm font-semibold uppercase tracking-wider text-surface-primary hover:bg-gold disabled:opacity-40 disabled:cursor-not-allowed shadow-md transition-all"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Adicionar ao Pedido</span>
              </button>
            </div>

            {/* Botão Secundário: Dúvida Rápida sobre o Produto */}
            <a
              href={productWaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="touch-target w-full flex items-center justify-center gap-2 rounded-sm border border-border-strong bg-transparent px-4 py-3 text-xs font-semibold uppercase tracking-wider text-hair-800 hover:border-whatsapp hover:text-whatsapp transition-colors"
            >
              <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
              <span>Tirar Dúvida no WhatsApp</span>
            </a>
          </div>

          {/* Garantias Oficiais Confirmadas */}
          <div className="pt-4 border-t border-border-subtle grid grid-cols-2 gap-3 text-xs text-hair-600">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-gold shrink-0" />
              <span>Envio para todo o Brasil</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-gold shrink-0" />
              <span>Cabelo 100% Humano Selecionado</span>
            </div>
          </div>
        </div>
      </div>

      {/* Seção Inferior: Especificações Técnicas e Características */}
      <div className="border-t border-border-subtle pt-12 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Características */}
          <div className="space-y-4">
            <h2 className="font-serif text-2xl text-hair-900 font-medium">
              Características dos Fios
            </h2>
            <ul className="space-y-2.5 text-sm text-hair-700">
              {product.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tabela de Especificações Técnicas */}
          <div className="space-y-4">
            <h2 className="font-serif text-2xl text-hair-900 font-medium">
              Especificações Técnicas
            </h2>
            <div className="rounded-md border border-border-subtle bg-surface-card overflow-hidden">
              <dl className="divide-y divide-border-subtle text-xs">
                {product.attributes.tipoCabelo && (
                  <div className="flex justify-between px-4 py-3">
                    <dt className="text-hair-500 font-medium">Tipo de Cabelo</dt>
                    <dd className="text-hair-900 font-semibold">{product.attributes.tipoCabelo}</dd>
                  </div>
                )}
                {product.attributes.comprimento && (
                  <div className="flex justify-between px-4 py-3">
                    <dt className="text-hair-500 font-medium">Comprimentos Disponíveis</dt>
                    <dd className="text-hair-900 font-semibold">{product.attributes.comprimento}</dd>
                  </div>
                )}
                {product.attributes.cor && (
                  <div className="flex justify-between px-4 py-3">
                    <dt className="text-hair-500 font-medium">Tonalidades / Cores</dt>
                    <dd className="text-hair-900 font-semibold">{product.attributes.cor}</dd>
                  </div>
                )}
                {product.attributes.textura && (
                  <div className="flex justify-between px-4 py-3">
                    <dt className="text-hair-500 font-medium">Textura dos Fios</dt>
                    <dd className="text-hair-900 font-semibold">{product.attributes.textura}</dd>
                  </div>
                )}
                <div className="flex justify-between px-4 py-3">
                  <dt className="text-hair-500 font-medium">Modalidade</dt>
                  <dd className="text-hair-900 font-semibold">Atacado e Varejo</dd>
                </div>
                <div className="flex justify-between px-4 py-3">
                  <dt className="text-hair-500 font-medium">Entrega</dt>
                  <dd className="text-hair-900 font-semibold">Envio para todo o Brasil</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Produtos Relacionados */}
      {relatedProducts.length > 0 && (
        <div className="border-t border-border-subtle pt-12 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl text-hair-900 font-medium">
              Você também pode se interessar
            </h2>
            <Link
              href="/catalogo"
              className="text-xs font-semibold uppercase tracking-wider text-hair-800 hover:text-gold transition-colors"
            >
              Ver todo o catálogo
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <div
                key={rel.id}
                className="rounded-md border border-border-subtle bg-surface-card p-4 flex gap-4 items-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded bg-surface-secondary">
                  {rel.images[0] && (
                    <Image
                      src={rel.images[0].url}
                      alt={rel.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  )}
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <h3 className="font-serif text-sm font-semibold text-hair-900 truncate">
                    {rel.name}
                  </h3>
                  <p className="text-xs text-gold font-medium">
                    {typeof rel.price === "number"
                      ? `R$ ${rel.price.toFixed(2)}`
                      : "Sob consulta"}
                  </p>
                  <Link
                    href={`/produto/${rel.slug}`}
                    className="inline-block text-xs font-semibold text-hair-800 hover:text-gold underline"
                  >
                    Ver detalhes
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
