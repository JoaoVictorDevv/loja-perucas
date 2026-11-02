"use client";

import React from "react";
import Image from "next/image";
import { Truck, Clock, Sparkles } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/common/Icons";
import { CONFIRMED_INFO } from "@/data/confirmedInfo";
import { PLACEHOLDER_SETTINGS } from "@/data/placeholders";
import { generateGeneralWhatsAppLink } from "@/lib/whatsapp";
import { trackConversionEvent } from "@/lib/analytics";

export default function ContactSection() {
  const waLink = generateGeneralWhatsAppLink(
    PLACEHOLDER_SETTINGS.whatsappNumber,
    "Olá! Estou pronta para minha transformação e gostaria de solicitar um orçamento na VLR Cabelos."
  );

  const handleWhatsAppClick = () => {
    trackConversionEvent("Contact", {
      location: "Bottom_CTA_Section",
      cta: "Iniciar Conversa no WhatsApp",
    });
  };

  return (
    <section id="contato" className="scroll-mt-24 py-20 bg-surface-primary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Card de Chamada Final para Ação (Inspirado no Card da Foto 1) */}
        <div className="relative overflow-hidden rounded-3xl border border-border-strong/40 bg-gradient-to-br from-surface-secondary via-champagne-50 to-surface-primary p-8 sm:p-14 shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Imagem Arredondada (Estilo Foto 1) */}
            <div className="lg:col-span-4 order-2 lg:order-1">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-square w-full overflow-hidden rounded-2xl border border-border-subtle shadow-md bg-surface-card">
                <Image
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1000&q=80"
                  alt="Resultado exuberante com cabelos VLR Cabelos"
                  fill
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Texto de Ação & Botões (Direita) */}
            <div className="lg:col-span-8 order-1 lg:order-2 space-y-6">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Atendimento Consultivo Direto</span>
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-hair-900 font-medium tracking-tight leading-tight">
                Pronta para a sua transformação?
              </h2>

              <p className="text-sm sm:text-base text-hair-600 font-light leading-relaxed max-w-xl">
                Tire suas dúvidas sobre tamanhos, gramaturas ideais e melhores métodos para o seu perfil ou para o estoque do seu salão. Nossa equipe responde rapidamente no WhatsApp com orçamentos personalizados.
              </p>

              <div className="flex flex-wrap gap-4 text-xs font-medium text-hair-700">
                <span className="flex items-center gap-1.5">
                  <Truck className="h-4 w-4 text-gold" />
                  {CONFIRMED_INFO.shippingNotice}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-gold" />
                  Atacado e Varejo
                </span>
              </div>

              {/* Ações de Contato Direto */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsAppClick}
                  className="touch-target inline-flex items-center justify-center gap-2.5 rounded-sm bg-whatsapp px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white shadow-md hover:bg-whatsapp-hover transition-all duration-300 active:scale-95"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>Iniciar Conversa no WhatsApp</span>
                </a>

                <a
                  href={CONFIRMED_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="touch-target inline-flex items-center justify-center gap-2.5 rounded-sm border border-border-strong bg-surface-card px-6 py-4 text-sm font-medium text-hair-900 hover:bg-champagne-100 transition-colors"
                >
                  <InstagramIcon className="h-5 w-5 text-gold" />
                  <span>Instagram ({CONFIRMED_INFO.instagramHandle})</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
