import React from "react";
import { Sparkles, Award, Store, Truck } from "lucide-react";

export default function PillarsBar() {
  const pillars = [
    {
      icon: Sparkles,
      title: "Exclusivamente do Sul",
      description: "Todos os nossos cabelos humanos são fios do Sul cuidadosamente selecionados.",
    },
    {
      icon: Award,
      title: "Mais de 10 Anos",
      description: "Tradição consolidada e conhecimento profundo no segmento de mega hair.",
    },
    {
      icon: Store,
      title: "Atacado e Varejo",
      description: "Condições especiais para cabeleireiros, salões de beleza e consumidoras.",
    },
    {
      icon: Truck,
      title: "Envio para Todo o Brasil",
      description: "Logística ágil e segura com rastreamento direto para o seu endereço.",
    },
  ];

  return (
    <section className="border-b border-border-subtle bg-surface-secondary py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex items-start gap-4 rounded-md border border-border-subtle/80 bg-surface-card p-4 shadow-xs"
              >
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-champagne-100 text-gold border border-gold-light/30">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-base font-semibold text-hair-900 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-hair-600 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
