"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { trackConversionEvent } from "@/lib/analytics";

export default function ArchedCategories() {
  const categories = [
    {
      id: "cat-brasileiro",
      name: "Naturais do Sul",
      subtitle: "Fios virgens, castanhos e pontas cheias",
      slug: "cabelos-do-sul-naturais",
      imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "cat-loiros-sul",
      name: "Loiros do Sul",
      subtitle: "Fios selecionados e clareados com cuidado",
      slug: "loiros-do-sul",
      imageUrl: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "cat-fita",
      name: "Fita com Cabelo do Sul",
      subtitle: "Aplicação discreta e confortável",
      slug: "fita-adesiva-cabelo-do-sul",
      imageUrl: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "cat-queratina",
      name: "Queratina com Cabelo do Sul",
      subtitle: "Distribuição mecha a mecha",
      slug: "nanocapsulas-queratina-cabelo-do-sul",
      imageUrl: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80",
    },
  ];

  const handleCategoryClick = (categoryName: string) => {
    trackConversionEvent("ViewContent", {
      content_type: "category_card",
      category: categoryName,
    });
  };

  return (
    <section className="py-20 bg-surface-primary border-b border-border-subtle">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da Seção (Inspirado no Lumière da Foto 1) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Nossa Curadoria</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-hair-900 font-medium tracking-tight">
              Cabelos do Sul Para a Sua Transformação
            </h2>
            <p className="text-sm sm:text-base text-hair-600 font-light leading-relaxed">
              Nossa curadoria é exclusiva de cabelos humanos do Sul. Escolha a textura, tonalidade e preparação ideal para o seu método de aplicação.
            </p>
          </div>

          <Link
            href="/catalogo"
            className="touch-target inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-hair-900 hover:text-gold transition-colors py-2 group"
          >
            <span>Ver todas as categorias</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Grid de 4 Cards Arqueados (Design Estilo Foto 1) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/catalogo?categoria=${cat.slug}`}
              onClick={() => handleCategoryClick(cat.name)}
              className="group flex flex-col text-center sm:text-left focus:outline-none"
            >
              {/* Moldura Arqueada (Arch Frame) */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[90px] border border-border-subtle bg-surface-secondary shadow-card group-hover:shadow-card-hover transition-all duration-500">
                <Image
                  src={cat.imageUrl}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-hair-900/10 group-hover:bg-transparent transition-colors" />
              </div>

              {/* Informações da Categoria */}
              <div className="pt-4 space-y-1">
                <h3 className="font-serif text-xl font-medium text-hair-900 group-hover:text-gold transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-hair-500 font-light">
                  {cat.subtitle}
                </p>
                <div className="pt-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-hair-800 group-hover:text-gold transition-colors">
                  <span>Explorar Linha</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
