"use client";

import React from "react";
import Image from "next/image";
import { Star, CheckCircle, Sparkles, Quote } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/Icons";
import { CustomerReview } from "@/data/placeholders";
import { PLACEHOLDER_SETTINGS } from "@/data/placeholders";
import { generateGeneralWhatsAppLink } from "@/lib/whatsapp";
import { trackConversionEvent } from "@/lib/analytics";

interface CustomerReviewsProps {
  reviews: CustomerReview[];
}

export default function CustomerReviews({ reviews }: CustomerReviewsProps) {
  const waLink = generateGeneralWhatsAppLink(
    PLACEHOLDER_SETTINGS.whatsappNumber,
    "Olá! Vi os depoimentos das clientes da VLR Cabelos e gostaria de solicitar um orçamento para o meu cabelo."
  );

  const handleClick = () => {
    trackConversionEvent("Contact", {
      location: "Customer_Reviews_Section",
      cta: "Pedir Orçamento no WhatsApp",
    });
  };

  return (
    <section id="avaliacoes" className="scroll-mt-24 py-20 bg-surface-secondary border-b border-border-subtle">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Cabeçalho da Seção */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold flex items-center justify-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            <span>Avaliações & Experiências Reais</span>
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-hair-900 font-medium tracking-tight">
            O Que Dizem Salões e Clientes
          </h2>

          <p className="text-sm sm:text-base text-hair-600 font-light leading-relaxed">
            Mais de uma década entregando naturalidade, fios rigorosamente selecionados e segurança para profissionais e consumidoras em todo o Brasil.
          </p>

          {/* Selo Resumo de Satisfação */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-6 text-xs text-hair-700">
            <div className="flex items-center gap-2">
              <div className="flex text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="font-bold text-hair-900">5.0 / 5.0</span>
              <span className="text-hair-500">(Avaliação Máxima)</span>
            </div>
            <span className="hidden sm:inline text-hair-300">•</span>
            <span className="font-medium text-hair-800">Mais de 10 anos de mercado</span>
            <span className="hidden sm:inline text-hair-300">•</span>
            <span className="font-medium text-hair-800">Cabelos 100% Humanos Selecionados</span>
          </div>
        </div>

        {/* Grid de Depoimentos / Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="relative flex flex-col justify-between rounded-xl border border-border-subtle bg-surface-card p-7 sm:p-8 shadow-card hover:shadow-card-hover transition-all duration-300"
            >
              <div className="space-y-4">
                {/* Cabeçalho do Card: Estrelas + Citação */}
                <div className="flex items-center justify-between">
                  <div className="flex text-gold">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-champagne-300/80" />
                </div>

                {/* Texto da Avaliação */}
                <p className="text-sm sm:text-base text-hair-700 font-light leading-relaxed italic">
                  &ldquo;{rev.text}&rdquo;
                </p>

                {/* Produto Citado */}
                {rev.productMentioned && (
                  <div className="inline-block rounded-sm bg-champagne-50 border border-gold-light/30 px-2.5 py-1 text-[11px] font-medium text-gold-dark">
                    Fios adquiridos: <strong>{rev.productMentioned}</strong>
                  </div>
                )}
              </div>

              {/* Autor / Cliente */}
              <div className="mt-6 pt-5 border-t border-border-subtle flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  {rev.avatar && (
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-gold-light shadow-xs">
                      <Image
                        src={rev.avatar}
                        alt={rev.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div>
                    <h3 className="font-serif text-base font-semibold text-hair-900 leading-snug">
                      {rev.name}
                    </h3>
                    <p className="text-xs text-hair-500 font-light">
                      {rev.role}
                    </p>
                  </div>
                </div>

                {rev.verified && (
                  <div
                    className="flex items-center gap-1 text-[11px] font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full shrink-0"
                    title="Depoimento de cliente com compra confirmada"
                  >
                    <CheckCircle className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Verificado</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* CTA da Seção de Avaliações */}
        <div className="text-center pt-4">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClick}
            className="touch-target inline-flex items-center justify-center gap-2.5 rounded-sm bg-whatsapp px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white shadow-md hover:bg-whatsapp-hover transition-all duration-300 active:scale-95"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span>Falar com Nossa Consultora no WhatsApp</span>
          </a>
          <p className="text-xs text-hair-500 mt-2">
            Atendimento imediato para salões, profissionais e pedidos no varejo.
          </p>
        </div>
      </div>
    </section>
  );
}
