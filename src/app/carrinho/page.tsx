"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  AlertCircle,
  Copy,
  Check,
  ArrowLeft,
  Truck,
  ShieldCheck,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/common/Icons";
import { useCart } from "@/context/CartContext";
import { generateWhatsAppOrderLink } from "@/lib/whatsapp";
import { PLACEHOLDER_SETTINGS } from "@/data/placeholders";
import { trackConversionEvent } from "@/lib/analytics";

export default function CarrinhoPage() {
  const {
    items,
    updateQuantity,
    removeItem,
    clearCart,
    subtotal,
    totalCount,
    hasUnavailableItems,
  } = useCart();

  const [copied, setCopied] = useState(false);

  const waResult = generateWhatsAppOrderLink(
    PLACEHOLDER_SETTINGS.whatsappNumber,
    items
  );

  const handleCopyOrder = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(waResult.messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="bg-surface-primary min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Cabeçalho */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-border-subtle pb-6">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl text-hair-900 font-medium">
              Meu Pedido de Orçamento
            </h1>
            <p className="text-xs text-hair-500 mt-1">
              {totalCount} {totalCount === 1 ? "item selecionado" : "itens selecionados"} • Envio para todo o Brasil
            </p>
          </div>

          <Link
            href="/catalogo"
            className="touch-target inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-hair-800 hover:text-gold transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Continuar Escolhendo Cabelos</span>
          </Link>
        </div>

        {/* Alerta de Produtos Indisponíveis */}
        {hasUnavailableItems && (
          <div className="rounded-md bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Aviso sobre o seu carrinho:</p>
              <p>
                Alguns itens sofreram atualizações no catálogo ou foram desativados. Revise suas escolhas antes de solicitar o orçamento.
              </p>
            </div>
          </div>
        )}

        {items.length === 0 ? (
          <div className="text-center py-20 rounded-lg border border-dashed border-border-strong bg-surface-card p-10 max-w-xl mx-auto space-y-4">
            <div className="inline-flex rounded-full bg-surface-secondary p-5 text-gold mb-2">
              <ShoppingBag className="h-10 w-10" />
            </div>
            <h2 className="font-serif text-2xl text-hair-900 font-medium">
              Seu carrinho está vazio
            </h2>
            <p className="text-sm text-hair-500 font-light max-w-sm mx-auto">
              Navegue pelo nosso catálogo exclusivo de cabelos humanos do Sul e adicione os fios desejados para orçar.
            </p>
            <div className="pt-2">
              <Link
                href="/catalogo"
                className="touch-target inline-flex items-center justify-center rounded-sm bg-hair-900 px-8 py-3 text-xs font-semibold uppercase tracking-wider text-surface-primary hover:bg-gold transition-colors shadow-sm"
              >
                Explorar Catálogo
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Tabela / Lista de Itens (Coluna Esquerda) */}
            <div className="lg:col-span-8 rounded-lg border border-border-subtle bg-surface-card p-6 shadow-sm divide-y divide-border-subtle">
              {items.map((item) => (
                <div key={item.id} className="py-6 first:pt-0 last:pb-0 flex flex-col sm:flex-row gap-6 items-start">
                  {/* Foto do Produto */}
                  <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-md border border-border-subtle bg-surface-secondary">
                    {item.primaryImage ? (
                      <Image
                        src={item.primaryImage}
                        alt={item.productName}
                        fill
                        sizes="112px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-xs text-hair-400">
                        Foto
                      </div>
                    )}
                  </div>

                  {/* Informações e Variações */}
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="font-serif text-lg font-medium text-hair-900">
                        <Link
                          href={`/produto/${item.productSlug}`}
                          className="hover:text-gold transition-colors"
                        >
                          {item.productName}
                        </Link>
                      </h2>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="touch-target p-1.5 text-hair-400 hover:text-red-700 transition-colors"
                        aria-label={`Remover ${item.productName}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Variações Selecionadas */}
                    {item.selectedVariations && Object.keys(item.selectedVariations).length > 0 && (
                      <div className="flex flex-wrap gap-2 text-xs">
                        {Object.entries(item.selectedVariations).map(([k, v]) => (
                          <span
                            key={k}
                            className="rounded bg-surface-secondary px-2.5 py-1 text-hair-700 border border-border-subtle"
                          >
                            <strong>{k}:</strong> {v}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Preço ou Sob Consulta */}
                    <div className="text-sm">
                      {typeof item.unitPrice === "number" ? (
                        <span className="font-semibold text-hair-900">
                          R$ {item.unitPrice.toLocaleString("pt-BR", { minimumFractionDigits: 2 })} un.
                        </span>
                      ) : (
                        <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                          Orçamento sob consulta
                        </span>
                      )}
                    </div>

                    {/* Controles de Quantidade */}
                    <div className="pt-2 flex items-center gap-4">
                      <div className="inline-flex items-center rounded-sm border border-border-strong bg-surface-primary">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          disabled={item.quantity <= 1}
                          className="touch-target h-9 w-9 text-hair-700 hover:bg-champagne-100 disabled:opacity-30 disabled:hover:bg-transparent"
                          aria-label="Diminuir quantidade"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-3 text-xs font-semibold text-hair-900 min-w-[28px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="touch-target h-9 w-9 text-hair-700 hover:bg-champagne-100"
                          aria-label="Aumentar quantidade"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      {item.isAvailable === false && (
                        <span className="rounded bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-700">
                          Indisponível no momento
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {/* Ação de Limpar Carrinho */}
              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => clearCart()}
                  className="text-xs text-hair-400 hover:text-red-700 underline transition-colors"
                >
                  Limpar todo o carrinho
                </button>
              </div>
            </div>

            {/* Resumo do Pedido e Finalização (Coluna Direita) */}
            <div className="lg:col-span-4 rounded-lg border border-border-subtle bg-surface-card p-6 shadow-sm space-y-6">
              <h2 className="font-serif text-xl font-medium text-hair-900 border-b border-border-subtle pb-4">
                Resumo do Orçamento
              </h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-hair-600">
                  <span>Total de unidades:</span>
                  <span className="font-semibold text-hair-900">{totalCount}</span>
                </div>

                <div className="flex justify-between items-baseline border-t border-border-subtle pt-3">
                  <span className="text-hair-800 font-medium">Subtotal estimado:</span>
                  <span className="font-serif text-xl font-semibold text-hair-900">
                    {subtotal !== null
                      ? `R$ ${subtotal.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`
                      : "Sob consulta no WhatsApp"}
                  </span>
                </div>
              </div>

              {/* Informações transparentes */}
              <div className="rounded bg-surface-secondary p-4 text-xs text-hair-600 space-y-2 border border-border-subtle">
                <div className="flex items-start gap-2">
                  <Truck className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                  <p>
                    O frete e o prazo de envio para a sua localidade serão cotados diretamente na conversa.
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <ShieldCheck className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                  <p>
                    Não cobramos nada no site. O pedido é enviado para nossa consultora formalizar os valores e tirar dúvidas.
                  </p>
                </div>
              </div>

              {/* Alerta de URL longa */}
              {waResult.isOverLimit && (
                <div className="rounded border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900 space-y-2">
                  <p className="font-medium">
                    Seu pedido é amplo e excedeu o limite direto de URL do WhatsApp.
                  </p>
                  <button
                    onClick={handleCopyOrder}
                    className="touch-target w-full flex items-center justify-center gap-2 rounded bg-amber-200 px-3 py-1.5 font-medium hover:bg-amber-300 text-amber-900 transition-colors"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    {copied ? "Pedido Copiado!" : "Copiar Texto do Pedido"}
                  </button>
                  <p className="text-[10px] text-amber-700">
                    Clique no botão abaixo para abrir o WhatsApp e simplesmente cole a mensagem.
                  </p>
                </div>
              )}

              {/* Botão Finalizar pelo WhatsApp */}
              <a
                href={waResult.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackConversionEvent("InitiateCheckout", {
                    total_count: totalCount,
                    subtotal: subtotal || "sob_consulta",
                    items_count: items.length,
                    page: "carrinho_page",
                  });
                }}
                className="touch-target w-full flex items-center justify-center gap-2 rounded-sm bg-whatsapp px-6 py-4 text-sm font-semibold uppercase tracking-wider text-white shadow-md hover:bg-whatsapp-hover transition-colors"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Finalizar pelo WhatsApp</span>
              </a>

              <p className="text-center text-[11px] text-hair-400">
                Seu carrinho continuará salvo caso queira retornar e adicionar novos itens.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
