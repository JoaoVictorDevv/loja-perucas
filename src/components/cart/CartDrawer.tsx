"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Trash2, Plus, Minus, AlertCircle, Copy, Check, MessageCircle } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/Icons";
import { useCart } from "@/context/CartContext";
import { generateWhatsAppOrderLink } from "@/lib/whatsapp";
import { PLACEHOLDER_SETTINGS } from "@/data/placeholders";
import { trackConversionEvent } from "@/lib/analytics";

export default function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearCart,
    subtotal,
    totalCount,
    hasUnavailableItems,
  } = useCart();

  const [copied, setCopied] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Fecha o drawer com a tecla ESC e previne scroll de fundo quando aberto
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isDrawerOpen) {
        closeDrawer();
      }
    };

    if (isDrawerOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
      requestAnimationFrame(() => closeButtonRef.current?.focus());
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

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
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Carrinho de pedidos VLR Cabelos"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-hair-900/60 backdrop-blur-sm transition-opacity"
        onClick={closeDrawer}
        aria-hidden="true"
      />

      {/* Drawer Container */}
      <div
        ref={drawerRef}
        className="relative flex h-full w-full max-w-md flex-col bg-surface-card shadow-drawer z-10 transition-transform duration-300 ease-out"
      >
        {/* Header do Drawer */}
        <div className="flex items-center justify-between border-b border-border-subtle px-6 py-5 bg-surface-primary">
          <div className="flex items-center gap-3">
            <h2 className="font-serif text-2xl text-hair-900 font-medium tracking-wide">
              Meu Pedido
            </h2>
            <span className="rounded-full bg-champagne-200 px-2.5 py-0.5 text-xs font-semibold text-hair-800">
              {totalCount} {totalCount === 1 ? "item" : "itens"}
            </span>
          </div>
          <button
            ref={closeButtonRef}
            onClick={closeDrawer}
            className="touch-target rounded-full p-2 text-hair-700 hover:bg-champagne-100 hover:text-hair-900 transition-colors"
            aria-label="Fechar carrinho"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Alerta se houver produtos indisponíveis/alterados no catálogo */}
        {hasUnavailableItems && (
          <div className="bg-amber-50 border-b border-amber-200 px-6 py-3 text-xs text-amber-800 flex items-start gap-2">
            <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <p>
              Alguns itens no seu carrinho sofreram alterações ou foram desativados. Verifique antes de enviar o orçamento.
            </p>
          </div>
        )}

        {/* Lista de Itens */}
        <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-border-subtle">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="rounded-full bg-surface-secondary p-5 mb-4 text-gold">
                <MessageCircle className="h-8 w-8" />
              </div>
              <p className="font-serif text-xl text-hair-900 mb-2">Seu carrinho está vazio</p>
              <p className="text-sm text-hair-500 max-w-xs mb-6">
                Explore nosso catálogo de cabelos humanos do Sul e adicione os produtos desejados.
              </p>
              <Link
                href="/catalogo"
                onClick={closeDrawer}
                className="touch-target inline-flex items-center justify-center rounded-sm bg-hair-900 px-6 py-3 text-sm font-medium text-surface-primary hover:bg-gold transition-colors"
              >
                Ver Catálogo de Cabelos
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="py-4 flex gap-4 items-start">
                {/* Imagem do Item */}
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md bg-surface-secondary border border-border-subtle">
                  {item.primaryImage ? (
                    <Image
                      src={item.primaryImage}
                      alt={item.productName}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-xs text-hair-400">
                      Foto
                    </div>
                  )}
                </div>

                {/* Detalhes do Item */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-hair-900 leading-tight">
                      {item.productName}
                    </h3>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="touch-target -mr-2 -mt-2 p-1.5 text-hair-400 hover:text-red-600 transition-colors"
                      title="Remover item"
                      aria-label={`Remover ${item.productName} do carrinho`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Variações selecionadas */}
                  {item.selectedVariations && Object.keys(item.selectedVariations).length > 0 && (
                    <div className="mt-1 space-y-0.5">
                      {Object.entries(item.selectedVariations).map(([k, v]) => (
                        <p key={k} className="text-xs text-hair-500">
                          <span className="font-medium text-hair-700">{k}:</span> {v}
                        </p>
                      ))}
                    </div>
                  )}

                  {/* Preço ou Sob Consulta */}
                  <div className="mt-2 text-xs">
                    {typeof item.unitPrice === "number" ? (
                      <span className="font-medium text-hair-800">
                        R$ {item.unitPrice.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                      </span>
                    ) : (
                      <span className="text-gold font-medium">Orçamento sob consulta</span>
                    )}
                  </div>

                  {/* Controles de Quantidade */}
                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center rounded border border-border-strong bg-surface-primary">
                      <button
                        onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        disabled={item.quantity <= 1}
                        className="touch-target h-8 w-8 text-hair-700 hover:bg-champagne-100 disabled:opacity-30 disabled:hover:bg-transparent"
                        aria-label="Diminuir quantidade"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="px-3 text-xs font-semibold text-hair-900 min-w-[24px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="touch-target h-8 w-8 text-hair-700 hover:bg-champagne-100"
                        aria-label="Aumentar quantidade"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>

                    {item.isAvailable === false && (
                      <span className="rounded bg-red-100 px-2 py-0.5 text-[11px] font-medium text-red-700">
                        Indisponível
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Rodapé do Drawer com Ações */}
        {items.length > 0 && (
          <div className="border-t border-border-subtle bg-surface-primary p-6 space-y-4">
            {/* Subtotal se disponível */}
            <div className="flex items-center justify-between text-sm">
              <span className="text-hair-600">Subtotal estimado:</span>
              <span className="font-serif text-lg font-semibold text-hair-900">
                {subtotal !== null
                  ? `R$ ${subtotal.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`
                  : "Sob consulta no WhatsApp"}
              </span>
            </div>

            <p className="text-[11px] text-hair-500 leading-relaxed">
              O site funciona como catálogo vitrine. Valores finais, atacado, prazos e opções de frete para todo o Brasil são negociados diretamente pelo WhatsApp.
            </p>

            {/* Alerta de tamanho excedido da URL wa.me */}
            {waResult.isOverLimit && (
              <div className="rounded border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900 space-y-2">
                <p className="font-medium">
                  Seu pedido possui muitos itens para a URL direta do WhatsApp.
                </p>
                <button
                  onClick={handleCopyOrder}
                  className="touch-target w-full flex items-center justify-center gap-2 rounded bg-amber-200 px-3 py-1.5 font-medium hover:bg-amber-300 text-amber-900 transition-colors"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? "Pedido Copiado!" : "Copiar Texto do Pedido"}
                </button>
                <p className="text-[10px] text-amber-700">
                  Depois de copiar, clique no botão verde abaixo para abrir a conversa e colar a mensagem.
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
                });
              }}
              className="touch-target w-full flex items-center justify-center gap-2 rounded-sm bg-whatsapp px-6 py-3.5 text-base font-semibold text-white shadow-md hover:bg-whatsapp-hover transition-colors"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Finalizar pelo WhatsApp
            </a>

            {/* Limpar carrinho */}
            <div className="flex justify-between items-center pt-2">
              <button
                onClick={() => clearCart()}
                className="text-xs text-hair-400 hover:text-red-600 underline transition-colors"
              >
                Limpar carrinho
              </button>
              <button
                onClick={closeDrawer}
                className="text-xs text-hair-600 hover:text-hair-900 font-medium"
              >
                Continuar escolhendo
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
