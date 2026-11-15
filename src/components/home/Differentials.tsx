import React from "react";
import { Sparkles, Award, Store, Truck, MessageCircleHeart, Feather } from "lucide-react";

export default function Differentials() {
  const differentials = [
    {
      icon: Sparkles,
      title: "Cabelos Humanos do Sul",
      description: "Origem única em todo o catálogo, com fios selecionados, naturais e de toque sedoso.",
    },
    {
      icon: Award,
      title: "Mais de 10 Anos de Experiência",
      description: "Tradição consolidada e conhecimento profundo no segmento de mega hair.",
    },
    {
      icon: Store,
      title: "Atacado e Varejo",
      description: "Atendimento tanto para profissionais e salões quanto para clientes finais.",
    },
    {
      icon: Truck,
      title: "Envio para Todo o Brasil",
      description: "Logística ágil e segura com rastreamento para qualquer localidade do país.",
    },
    {
      icon: MessageCircleHeart,
      title: "Atendimento Personalizado",
      description: "Consultoria direta via WhatsApp para apoiar na melhor escolha para o seu cabelo.",
    },
    {
      icon: Feather,
      title: "Qualidade e Naturalidade",
      description: "Fios com pontas cheias, caimento leve e integração perfeita aos fios originais.",
    },
  ];

  return (
    <section id="diferenciais" className="scroll-mt-24 py-20 bg-surface-primary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Por que escolher a VLR Cabelos
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-hair-900 font-medium tracking-tight">
            Nossos Diferenciais
          </h2>
          <p className="text-sm text-hair-600 font-light">
            Especialização em cabelos humanos do Sul, com transparência sobre a origem dos fios em todo o catálogo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {differentials.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group relative rounded-md border border-border-subtle bg-surface-card p-6 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-champagne-50 border border-gold-light/30 text-gold group-hover:bg-gold group-hover:text-surface-primary transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-xl font-medium text-hair-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-hair-600 leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
