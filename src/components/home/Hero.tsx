"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Sparkles, Star, ShieldCheck, Truck } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/Icons";
import { CONFIRMED_INFO } from "@/data/confirmedInfo";
import { PLACEHOLDER_SETTINGS } from "@/data/placeholders";
import { generateGeneralWhatsAppLink } from "@/lib/whatsapp";
import { trackConversionEvent } from "@/lib/analytics";

export default function Hero() {
  const waLink = generateGeneralWhatsAppLink(
    PLACEHOLDER_SETTINGS.whatsappNumber,
    "Olá! Vim pelo site da VLR Cabelos e gostaria de solicitar um orçamento dos cabelos humanos."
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
    <section className="relative overflow-hidden bg-[#140E0B] text-surface-primary min-h-[580px] sm:min-h-[640px] lg:min-h-[700px] flex items-center border-b border-border-strong/20">
      {/* Imagem de Fundo com Modelo de Cabelos Deslumbrantes (Estilo Imagem 2) */}
      <div className="absolute inset-0 z-0">
        <div className="relative h-full w-full">
          <Image
            src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1920&q=85"
            alt="VLR Cabelos - Cabelos 100% Humanos Selecionados e Mega Hair"
            fill
            priority
            sizes="100vw"
            className="object-cover object-right sm:object-center lg:object-right opacity-85 scale-105 transition-transform duration-1000 ease-out"
          />
          {/* Gradiente de Fusão Editorial: Mantém o marrom escuro à esquerda e destaca o rosto/cabelo à direita */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#140E0B] via-[#140E0B]/90 to-transparent lg:w-3/4" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#140E0B] via-transparent to-[#140E0B]/40 lg:hidden" />
        </div>
      </div>

      {/* Conteúdo em Alta Legibilidade & Alto Poder de Conversão (CRO) */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 w-full">
        <div className="max-w-2xl space-y-6 text-left">
          {/* Micro-badge de Confiança */}
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-hair-900/80 backdrop-blur-md px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold-light">
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            <span>Curadoria Premium • Cabelos 100% Humanos</span>
          </div>

          {/* Headline Principal Oficial */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-normal tracking-tight text-white leading-[1.1]">
            Seu cabelo,{" "}
            <span className="italic font-light text-champagne-200 block sm:inline">
              sua transformação.
            </span>
          </h1>

          {/* Texto de Apoio Oficial */}
          <p className="text-base sm:text-lg text-hair-200 font-light leading-relaxed max-w-xl">
            {CONFIRMED_INFO.heroSupportText}
          </p>

          {/* Provas Sociais e Selos Oficiais */}
          <div className="pt-1 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-hair-300 font-medium">
            <div className="flex items-center gap-1.5 text-gold-light">
              <div className="flex text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <span className="font-semibold text-white">Mais de 10 anos</span> de experiência
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-gold" />
              <span>Atacado e Varejo</span>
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
              href="#destaques"
              onClick={handleCatalogClick}
              className="touch-target inline-flex items-center justify-center gap-2.5 rounded-sm bg-gold px-8 py-4 text-sm font-semibold uppercase tracking-wider text-hair-900 hover:bg-gold-light hover:shadow-lg transition-all duration-300 shadow-md active:scale-95 text-center"
            >
              <span>Conheça nosso catálogo</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            {/* CTA 2: WhatsApp Direto */}
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="touch-target inline-flex items-center justify-center gap-2.5 rounded-sm border-2 border-whatsapp bg-whatsapp/20 backdrop-blur-sm px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white hover:bg-whatsapp hover:shadow-floating transition-all duration-300 shadow-md active:scale-95 text-center"
            >
              <WhatsAppIcon className="h-5 w-5 text-whatsapp group-hover:text-white" />
              <span>Fale conosco pelo WhatsApp</span>
            </a>
          </div>

          {/* Micro-texto de garantia */}
          <p className="text-[11px] text-hair-400 font-light">
            * Orçamento sem compromisso. Atendimento rápido e consultivo para salões e consumidoras finais.
          </p>
        </div>
      </div>
    </section>
  );
}
