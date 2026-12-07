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
  title: "Catálogo de Cabelos Humanos do Sul | VLR Cabelos",
  description:
    "Explore nosso catálogo exclusivo de cabelos humanos do Sul: naturais, loiros, ondulados, cacheados, fita adesiva e queratina.",
};

export default async function CatalogoPage({
  searchParams,
}: {
  searchParams?: Promise<{
    categoria?: string;
    busca?: string;
    comprimento?: string;
    cor?: string;
    textura?: string;
    ordenar?: "featured" | "newest" | "name_asc";
  }>;
}) {
  const params = await searchParams;
  const filterOptions: FilterOptions = {
    categorySlug: params?.categoria?.slice(0, 100),
    search: params?.busca?.slice(0, 100),
    length: params?.comprimento?.slice(0, 50),
    color: params?.cor?.slice(0, 80),
    texture: params?.textura?.slice(0, 80),
    sortBy: params?.ordenar,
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
    <div className="pb-20 pt-10 sm:pt-16">
      <div className="container-page">
        {/* Cabeçalho da página */}
        <div className="max-w-3xl">
          <p className="eyebrow">Catálogo · todos os fios são humanos do Sul</p>
          <h1 className="display-xl mt-3 text-hair-900">Catálogo</h1>
          <p className="lead mt-5">
            Escolha textura, cor, comprimento e método. Monte seu pedido e receba o orçamento pelo WhatsApp.
          </p>
        </div>

        {/* Filtros sincronizados com a URL */}
        <div className="mt-10">
          <FilterBar categories={categories} metadata={metadata} totalResults={products.length} />
        </div>

        {/* Resultados */}
        {products.length === 0 ? (
          <div className="card mx-auto mt-10 max-w-xl p-8 text-center">
            <AlertCircle className="mx-auto h-8 w-8 text-gold" />
            <h2 className="display-md mt-4 text-hair-900">Nenhum cabelo com esses filtros</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-hair-600">
              Tente outra combinação de comprimento, cor ou linha. Se procura um lote específico, fale com a Val.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/catalogo" className="btn-primary">Limpar filtros</Link>
              <a href={waConsultLink} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <WhatsAppIcon className="h-5 w-5 text-whatsapp" />
                Consultar no WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product, idx) => (
              <ProductCard key={product.id} product={product} priorityImage={idx < 4} />
            ))}
          </div>
        )}

        {/* Ponte para o atacado */}
        <div className="mt-20 flex flex-col gap-6 rounded-3xl bg-espresso p-8 text-white sm:p-12 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow-light">Para salões e profissionais</p>
            <h2 className="display-md mt-2">Compra para o seu salão? Peça a tabela de atacado.</h2>
          </div>
          <Link href="/atacado" className="btn-gold shrink-0">Ver condições de atacado</Link>
        </div>
      </div>
    </div>
  );
}
