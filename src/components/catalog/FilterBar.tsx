"use client";

import React, { useState, useTransition } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Search, SlidersHorizontal, X, RotateCcw } from "lucide-react";
import { Category } from "@/types/product";
import { CatalogFilterMetadata } from "@/lib/dataService";

interface FilterBarProps {
  categories: Category[];
  metadata: CatalogFilterMetadata;
  totalResults: number;
}

export default function FilterBar({
  categories,
  metadata,
  totalResults,
}: FilterBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Valores atuais extraídos da URL
  const currentCategory = searchParams.get("categoria") || "todas";
  const currentSearch = searchParams.get("busca") || "";
  const currentLength = searchParams.get("comprimento") || "todos";
  const currentColor = searchParams.get("cor") || "todas";
  const currentTexture = searchParams.get("textura") || "todas";
  const currentSort = searchParams.get("ordenar") || "destaque";

  const [searchInput, setSearchInput] = useState(currentSearch);

  // Atualiza a URL preservando os demais parâmetros
  const updateUrlParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === "todas" || value === "todos" || value === "destaque" || value === "") {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUrlParam("busca", searchInput.trim());
  };

  const clearAllFilters = () => {
    setSearchInput("");
    startTransition(() => {
      router.push(pathname, { scroll: false });
    });
  };

  const hasActiveFilters =
    currentCategory !== "todas" ||
    currentSearch !== "" ||
    currentLength !== "todos" ||
    currentColor !== "todas" ||
    currentTexture !== "todas" ||
    currentSort !== "destaque";

  return (
    <div className="space-y-6">
      {/* Barra de Busca + Botão Filtros Mobile + Ordenação */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        {/* Formulário de Busca por Nome/Características */}
        <form
          onSubmit={handleSearchSubmit}
          className="relative w-full sm:max-w-md flex items-center"
        >
          <Search className="absolute left-3.5 h-4 w-4 text-hair-400 pointer-events-none" />
          <input
            aria-label="Buscar produtos no catálogo"
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Buscar por nome, fio ou método..."
            className="w-full rounded-sm border border-border-subtle bg-surface-card pl-10 pr-10 py-2.5 text-sm text-hair-900 placeholder-hair-400 focus:border-gold focus:outline-none transition-colors"
          />
          {searchInput && (
            <button
              type="button"
              onClick={() => {
                setSearchInput("");
                updateUrlParam("busca", "");
              }}
              className="absolute right-3 p-1 text-hair-400 hover:text-hair-700"
              aria-label="Limpar busca"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </form>

        <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-3">
          {/* Botão de Alternar Filtros Avançados no Mobile */}
          <button
            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
            className="touch-target inline-flex items-center gap-2 rounded-sm border border-border-strong bg-surface-card px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-hair-900 md:hidden"
            aria-expanded={mobileFiltersOpen}
          >
            <SlidersHorizontal className="h-4 w-4 text-gold" />
            <span>Filtros {hasActiveFilters && "• Ativos"}</span>
          </button>

          {/* Seletor de Ordenação */}
          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="text-xs text-hair-500 whitespace-nowrap hidden lg:inline">
              Ordenar por:
            </label>
            <select
              id="sort-select"
              value={currentSort}
              onChange={(e) => updateUrlParam("ordenar", e.target.value)}
              className="rounded-sm border border-border-subtle bg-surface-card px-3 py-2.5 text-xs font-medium text-hair-900 focus:border-gold focus:outline-none"
            >
              <option value="destaque">Destaques</option>
              <option value="nome_asc">Nome (A - Z)</option>
              <option value="newest">Mais recentes</option>
            </select>
          </div>
        </div>
      </div>

      {/* Categorias em Pílulas / Abas de Alta Legibilidade */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => updateUrlParam("categoria", "todas")}
          className={`touch-target shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider transition-all ${
            currentCategory === "todas"
              ? "bg-hair-900 text-surface-primary shadow-sm"
              : "bg-surface-secondary text-hair-700 hover:bg-champagne-200 border border-border-subtle"
          }`}
        >
          Todas as Categorias
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => updateUrlParam("categoria", cat.slug)}
            className={`touch-target shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider transition-all ${
              currentCategory === cat.slug
                ? "bg-hair-900 text-surface-primary shadow-sm"
                : "bg-surface-secondary text-hair-700 hover:bg-champagne-200 border border-border-subtle"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Painel de Filtros Específicos (Comprimento, Cor, Textura) */}
      <div
        aria-busy={isPending}
        className={`${
          mobileFiltersOpen ? "block" : "hidden"
        } md:block rounded-md border border-border-subtle bg-surface-card p-5 shadow-sm transition-opacity ${isPending ? "opacity-60" : "opacity-100"}`}
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Filtro de Comprimento */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-hair-700 mb-2">
              Comprimento
            </label>
            <select
              value={currentLength}
              onChange={(e) => updateUrlParam("comprimento", e.target.value)}
              className="w-full rounded border border-border-subtle bg-surface-primary px-3 py-2 text-xs text-hair-900 focus:border-gold focus:outline-none"
            >
              <option value="todos">Todos os comprimentos</option>
              {metadata.lengths.map((len) => (
                <option key={len} value={len}>
                  {len}
                </option>
              ))}
            </select>
          </div>

          {/* Filtro de Cor / Tonalidade */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-hair-700 mb-2">
              Cor / Tonalidade
            </label>
            <select
              value={currentColor}
              onChange={(e) => updateUrlParam("cor", e.target.value)}
              className="w-full rounded border border-border-subtle bg-surface-primary px-3 py-2 text-xs text-hair-900 focus:border-gold focus:outline-none"
            >
              <option value="todas">Todas as nuances</option>
              {metadata.colors.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Filtro de Textura */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-hair-700 mb-2">
              Textura
            </label>
            <select
              value={currentTexture}
              onChange={(e) => updateUrlParam("textura", e.target.value)}
              className="w-full rounded border border-border-subtle bg-surface-primary px-3 py-2 text-xs text-hair-900 focus:border-gold focus:outline-none"
            >
              <option value="todas">Todas as texturas</option>
              {metadata.textures.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Linha de Rodapé dos Filtros: Total e Limpar */}
        <div className="mt-4 pt-3 border-t border-border-subtle flex items-center justify-between text-xs">
          <span className="text-hair-600 font-medium" aria-live="polite">
            {isPending ? "Atualizando..." : `Exibindo ${totalResults} ${totalResults === 1 ? "produto" : "produtos"}`}
          </span>

          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1.5 text-hair-600 hover:text-red-700 font-semibold transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Limpar todos os filtros</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
