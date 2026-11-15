"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Sparkles, ShieldCheck, Truck, Store } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/Icons";
import { CONFIRMED_INFO } from "@/data/confirmedInfo";
import { PLACEHOLDER_SETTINGS } from "@/data/placeholders";
import { generateGeneralWhatsAppLink } from "@/lib/whatsapp";
import { trackConversionEvent } from "@/lib/analytics";

export default function Hero() {
  const waLink = generateGeneralWhatsAppLink(
    PLACEHOLDER_SETTINGS.whatsappNumber,
    "Olá! Vim pelo site da VLR Cabelos e gostaria de solicitar um orçamento de cabelos humanos do Sul."
  );

  const handleWhatsAppClick = () => {
    trackConversionEvent("Contact", {
      location: "Hero_Opening",
      cta: "Fale conosco pelo WhatsApp",
    });
  };

  const handleCatalogClick = () => {
    trackConversionEvent("ViewContent", {
      location: "Hero_Opening",
      cta: "Conheça nosso catálogo",
    });
  };

  return (
    <section className="relative flex min-h-[600px] items-center overflow-hidden border-b border-border-strong/20 bg-[#140E0B] text-surface-primary sm:min-h-[640px] lg:min-h-[680px]">
      {/* Imagem de Fundo com Modelo de Cabelos Deslumbrantes (Estilo Imagem 2) */}
      <div className="absolute inset-0 z-0">
        <div className="relative h-full w-full">
          <Image
            src="/images/val-cherri/hero-cabelos-do-sul-v3.png"
            alt="Cabelos humanos do Sul em tons castanhos selecionados pela VLR Cabelos"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-90 lg:object-[center_50%]"
          />
          {/* Gradiente de Fusão Editorial: Mantém o marrom escuro à esquerda e destaca o rosto/cabelo à direita */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#140E0B] via-[#140E0B]/90 to-[#140E0B]/10 lg:w-[82%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#140E0B] via-transparent to-[#140E0B]/30 lg:hidden" />
        </div>
      </div>

      {/* Conteúdo em Alta Legibilidade & Alto Poder de Conversão (CRO) */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 w-full">
        <div className="max-w-2xl space-y-6 text-left">
          {/* Micro-badge de Confiança */}
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-hair-900/80 backdrop-blur-md px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold-light">
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            <span>Curadoria exclusiva • Cabelos Humanos do Sul</span>
          </div>

          {/* Headline Principal Oficial */}
          <h1 className="max-w-xl font-serif text-5xl font-normal leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Seu cabelo,
            <span className="mt-1 block font-light italic text-champagne-200">sua transformação.</span>
          </h1>

          {/* Texto de Apoio Oficial */}
          <p className="text-base sm:text-lg text-hair-200 font-light leading-relaxed max-w-xl">
            {CONFIRMED_INFO.heroSupportText}
          </p>

          {/* Provas Sociais e Selos Oficiais */}
          <div className="grid max-w-xl grid-cols-1 gap-2 text-xs font-medium text-hair-200 sm:grid-cols-3 sm:gap-4">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-gold" />
              <span>Mais de 10 anos</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Store className="h-4 w-4 text-gold" />
              <span>Atacado e varejo</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Truck className="h-4 w-4 text-gold" />
              <span>Envio para todo o Brasil</span>
            </div>
          </div>

          {/* Os Dois Botões de Ação de Alta Conversão (CTAs) */}
          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            {/* CTA 1: Rola até o catálogo na Home */}
            <a
              href="/catalogo"
              onClick={handleCatalogClick}
              className="touch-target inline-flex items-center justify-center gap-2.5 rounded-sm bg-gold px-8 py-4 text-sm font-semibold uppercase tracking-wider text-hair-900 hover:bg-gold-light hover:shadow-lg transition-all duration-300 shadow-md active:scale-95 text-center"
            >
              <span>Explorar catálogo</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            {/* CTA 2: WhatsApp Direto */}
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="touch-target inline-flex items-center justify-center gap-2.5 rounded-sm border border-white/40 bg-white/10 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white backdrop-blur-sm transition-all duration-300 hover:border-whatsapp hover:bg-whatsapp hover:shadow-floating active:scale-95 text-center"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Fale conosco pelo WhatsApp</span>
            </a>
          </div>

          {/* Micro-texto de garantia */}
          <p className="text-[11px] text-hair-400 font-light">
            Orçamento sem compromisso · Atendimento consultivo para profissionais e consumidoras finais.
          </p>
        </div>
      </div>
    </section>
  );
}
