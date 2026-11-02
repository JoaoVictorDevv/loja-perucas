import React from "react";
import Link from "next/link";
import { Sparkles, AlertCircle } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/Icons";
import ProductCard from "@/components/catalog/ProductCard";
import FilterBar from "@/components/catalog/FilterBar";
import {
  getProducts,
  getCategories,
  getCatalogFilterMetadata,
  FilterOptions,
} from "@/lib/dataService";
import { PLACEHOLDER_SETTINGS } from "@/data/placeholders";
import { generateGeneralWhatsAppLink } from "@/lib/whatsapp";

export const metadata = {
  title: "Catálogo de Cabelos 100% Humanos | VLR Cabelos",
  description:
    "Explore nosso catálogo completo com cabelos brasileiros do sul, russos, mega hair fita adesiva e queratina. Escolha suas variações e solicite orçamento direto pelo WhatsApp.",
};

export default async function CatalogoPage({
  searchParams,
}: {
  searchParams?: {
    categoria?: string;
    busca?: string;
    comprimento?: string;
    cor?: string;
    textura?: string;
    ordenar?: "featured" | "newest" | "name_asc";
  };
}) {
  const filterOptions: FilterOptions = {
    categorySlug: searchParams?.categoria,
    search: searchParams?.busca,
    length: searchParams?.comprimento,
    color: searchParams?.cor,
    texture: searchParams?.textura,
    sortBy: searchParams?.ordenar,
  };

  const [categories, metadata, products] = await Promise.all([
    getCategories(),
    getCatalogFilterMetadata(),
    getProducts(filterOptions),
  ]);

  const waConsultLink = generateGeneralWhatsAppLink(
    PLACEHOLDER_SETTINGS.whatsappNumber,
    "Olá! Gostaria de consultar a disponibilidade de cabelos personalizados que não encontrei no catálogo."
  );

  return (
    <div className="bg-surface-primary min-h-screen py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Cabeçalho da Página */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-border-strong/50 bg-surface-secondary px-4 py-1 text-xs font-semibold uppercase tracking-widest text-hair-800">
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            <span>Curadoria Exclusiva • Fios Selecionados</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl text-hair-900 font-medium tracking-tight">
            Catálogo de Cabelos & Mega Hair
          </h1>

          <p className="text-sm sm:text-base text-hair-600 font-light leading-relaxed">
            Selecione seus produtos e variações preferidas. Ao finalizar seu pedido, uma mensagem formatada é enviada diretamente ao nosso WhatsApp para alinhamento de valores, atacado e envio para todo o Brasil.
          </p>
        </div>

        {/* Barra de Filtros Interativa (Sincronizada com URL) */}
        <FilterBar
          categories={categories}
          metadata={metadata}
          totalResults={products.length}
        />

        {/* Grid de Resultados */}
        {products.length === 0 ? (
          <div className="text-center py-20 rounded-lg border border-dashed border-border-strong bg-surface-card p-8 max-w-xl mx-auto space-y-4">
            <div className="inline-flex rounded-full bg-champagne-100 p-4 text-gold mb-1">
              <AlertCircle className="h-8 w-8" />
            </div>
            <h2 className="font-serif text-2xl text-hair-900">
              Nenhum cabelo encontrado com estes filtros
            </h2>
            <p className="text-sm text-hair-600 font-light leading-relaxed">
              Tente alterar a combinação de comprimento, cor ou categoria. Se procura um lote específico ou sob encomenda, fale conosco diretamente.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/catalogo"
                className="touch-target inline-flex items-center justify-center rounded-sm bg-hair-900 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-surface-primary hover:bg-gold transition-colors"
              >
                Limpar Todos os Filtros
              </Link>
              <a
                href={waConsultLink}
                target="_blank"
                rel="noopener noreferrer"
                className="touch-target inline-flex items-center justify-center gap-2 rounded-sm border border-whatsapp px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-hair-900 hover:bg-whatsapp hover:text-white transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
                <span>Consultar no WhatsApp</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                priorityImage={idx < 4}
              />
            ))}
          </div>
        )}

        {/* Banner de Rodapé do Catálogo */}
        <div className="rounded-lg border border-border-subtle bg-surface-secondary p-8 text-center space-y-3">
          <h2 className="font-serif text-xl sm:text-2xl text-hair-900 font-medium">
            Procura uma especificação personalizada ou compras em grande volume?
          </h2>
          <p className="text-sm text-hair-600 font-light max-w-xl mx-auto">
            Atendemos salões e profissionais com condições diferenciadas no atacado. Entre em contato com nossa equipe técnica pelo WhatsApp.
          </p>
          <div className="pt-2">
            <a
              href={waConsultLink}
              target="_blank"
              rel="noopener noreferrer"
              className="touch-target inline-flex items-center gap-2 rounded-sm bg-whatsapp px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-sm hover:bg-whatsapp-hover transition-colors"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Falar com Atendimento de Atacado</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
