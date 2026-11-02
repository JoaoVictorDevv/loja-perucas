"use client";

import React from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/Icons";
import { PLACEHOLDER_SETTINGS } from "@/data/placeholders";
import { generateGeneralWhatsAppLink } from "@/lib/whatsapp";
import { trackConversionEvent } from "@/lib/analytics";

export default function EditorialBanner() {
  const waLink = generateGeneralWhatsAppLink(
    PLACEHOLDER_SETTINGS.whatsappNumber,
    "Olá! Vi o destaque da VLR Cabelos e gostaria de consultar cabelos humanos para transformação."
  );

  const handleClick = () => {
    trackConversionEvent("Contact", {
      location: "Editorial_Banner",
      cta: "Solicitar Consultoria no WhatsApp",
    });
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-gradient-to-br from-[#2D211A] to-[#1A120E] text-surface-primary shadow-xl border border-border-strong/30">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Conteúdo Editorial (Esquerda) */}
          <div className="p-8 sm:p-14 lg:col-span-7 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-light flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span>Mais que Cabelo • A Sua Melhor Versão</span>
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white leading-tight">
              A naturalidade que você sente.{" "}
              <span className="italic font-light text-champagne-200">
                A beleza que todos admiram.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-hair-200 font-light leading-relaxed max-w-xl">
              Nossa missão é fornecer fios humanos selecionados mecha a mecha, garantindo cutículas preservadas, pontas volumosas e integração perfeita ao seu cabelo original.
            </p>

            <div className="pt-2">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleClick}
                className="touch-target inline-flex items-center justify-center gap-2.5 rounded-sm bg-whatsapp px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white shadow-md hover:bg-whatsapp-hover transition-all duration-300 active:scale-95"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Solicitar Consultoria no WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Imagem Editorial (Direita) */}
          <div className="relative h-72 sm:h-96 lg:h-full min-h-[360px] lg:col-span-5 bg-hair-900">
            <Image
              src="https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=1200&q=80"
              alt="Naturalidade e brilho dos cabelos humanos VLR Cabelos"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#2D211A] via-transparent to-transparent lg:block hidden" />
          </div>
        </div>
      </div>
    </section>
  );
}
