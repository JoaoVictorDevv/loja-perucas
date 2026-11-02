import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import Hero from "@/components/home/Hero";
import PillarsBar from "@/components/home/PillarsBar";
import ArchedCategories from "@/components/home/ArchedCategories";
import CampaignBanner from "@/components/home/CampaignBanner";
import EditorialBanner from "@/components/home/EditorialBanner";
import AboutSection from "@/components/home/AboutSection";
import Differentials from "@/components/home/Differentials";
import ResultsGallery from "@/components/home/ResultsGallery";
import CustomerReviews from "@/components/home/CustomerReviews";
import ContactSection from "@/components/home/ContactSection";
import ProductCard from "@/components/catalog/ProductCard";
import { getProducts, getActiveCampaign, getCustomerReviews } from "@/lib/dataService";

export default async function HomePage() {
  const [featuredProducts, activeCampaign, customerReviews] = await Promise.all([
    getProducts({ featuredOnly: true }),
    getActiveCampaign(),
    getCustomerReviews(),
  ]);

  return (
    <div className="flex flex-col">
      {/* 1. Hero de Alto Impacto (Design Inspirado na Imagem 2) */}
      <Hero />

      {/* 2. Barra de 4 Pilares de Confiança (Design Inspirado na Imagem 1) */}
      <PillarsBar />

      {/* 3. Cards Arqueados de Categorias (Design Inspirado na Imagem 1 "Luxury Care For Every You") */}
      <ArchedCategories />

      {/* 4. Campanha Ativa (se houver banner vigente) */}
      <CampaignBanner campaign={activeCampaign} />

      {/* 5. Vitrine de Produtos em Destaque */}
      <section id="destaques" className="scroll-mt-24 py-20 bg-surface-primary border-b border-border-subtle">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Curadoria Especial</span>
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-hair-900 font-medium tracking-tight">
                Produtos em Destaque
              </h2>
              <p className="text-sm text-hair-600 font-light max-w-lg">
                Fios selecionados para alta performance, mega hair e transformações elegantes.
              </p>
            </div>

            <Link
              href="/catalogo"
              className="touch-target inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-hair-900 hover:text-gold transition-colors py-2 group"
            >
              <span>Ver catálogo completo</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 4).map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                priorityImage={idx === 0}
              />
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <Link
              href="/catalogo"
              className="touch-target inline-flex items-center justify-center gap-2 rounded-sm bg-hair-900 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-surface-primary hover:bg-gold transition-colors w-full"
            >
              <span>Explorar todo o catálogo</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Banner Editorial de Alta Elegância */}
      <EditorialBanner />

      {/* 7. Sobre a VLR Cabelos (estritamente com informações 100% confirmadas) */}
      <AboutSection />

      {/* 8. Nossos Diferenciais */}
      <Differentials />

      {/* 9. Galeria de Resultados com Lightbox */}
      <ResultsGallery />

      {/* 10. Avaliações e Depoimentos de Clientes (Reviews) */}
      <CustomerReviews reviews={customerReviews} />

      {/* 11. Card de Chamada Final para Ação */}
      <ContactSection />
    </div>
  );
}
