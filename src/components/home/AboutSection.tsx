import React from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { CONFIRMED_INFO } from "@/data/confirmedInfo";

export default function AboutSection() {
  return (
    <section id="sobre" className="scroll-mt-24 py-20 bg-surface-secondary border-y border-border-subtle">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Imagem de Qualidade e Confiança */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative aspect-[1144/1376] rounded-lg overflow-hidden border border-border-subtle shadow-card bg-surface-primary">
              <Image
                src="/images/val-cherri/val-cherri-quem-sou-eu-v2.png"
                alt="Val Cherri, fundadora da VLR Cabelos"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Texto Institucional (Baseado Apenas nos Fatos Confirmados) */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div className="inline-block">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Conheça a especialista
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-hair-900 font-medium tracking-tight mt-1">
                Por trás da VLR: Val Cherri
              </h2>
            </div>

            <p className="text-base text-hair-700 leading-relaxed font-light">
              Val Cherri é especialista em <strong>cabelos humanos do Sul</strong> e fornecedora de fios 100% naturais, sem misturas. Paranaense, mãe e empresária, transformou sua experiência no segmento capilar em um atendimento próximo e criterioso.
            </p>

            <p className="text-base text-hair-700 leading-relaxed font-light">
              Há mais de 10 anos, a VLR atende no <strong>atacado</strong> e no <strong>varejo</strong>, oferecendo lotes selecionados para profissionais, salões e clientes finais em todo o Brasil.
            </p>

            {/* Lista dos Pilares Oficiais */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CONFIRMED_INFO.confirmedPillars.slice(0, 4).map((pillar) => (
                <div
                  key={pillar.id}
                  className="flex items-start gap-3 rounded border border-border-subtle bg-surface-primary p-3.5"
                >
                  <CheckCircle2 className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-hair-900">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-hair-500 mt-0.5">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 text-xs text-hair-500 border-l-2 border-gold pl-3">
              Nosso atendimento é consultivo e humanizado via WhatsApp para esclarecer dúvidas sobre gramaturas, métodos e indicações para cada tipo de fio.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
