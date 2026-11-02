"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import { PLACEHOLDER_GALLERY_RESULTS } from "@/data/placeholders";

export default function ResultsGallery() {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const images = PLACEHOLDER_GALLERY_RESULTS;

  // Fechamento e navegação com teclado no Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImageIndex === null) return;

      if (e.key === "Escape") {
        setSelectedImageIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedImageIndex((prev) => (prev !== null ? (prev + 1) % images.length : null));
      } else if (e.key === "ArrowLeft") {
        setSelectedImageIndex((prev) =>
          prev !== null ? (prev - 1 + images.length) % images.length : null
        );
      }
    };

    if (selectedImageIndex !== null) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImageIndex, images.length]);

  return (
    <section id="galeria" className="scroll-mt-24 py-20 bg-surface-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Transformações Reais
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-hair-900 font-medium tracking-tight">
            Galeria de Resultados
          </h2>
          <p className="text-sm text-hair-600 font-light">
            Veja a naturalidade, caimento e brilho dos nossos cabelos 100% humanos aplicados. Clique em qualquer foto para ampliar.
          </p>
        </div>

        {/* Grid de Imagens */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {images.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setSelectedImageIndex(idx)}
              className="group relative aspect-[4/5] w-full overflow-hidden rounded-md bg-surface-primary border border-border-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-gold text-left"
              aria-label={`Ampliar foto: ${item.caption}`}
            >
              <Image
                src={item.imageUrl}
                alt={item.caption}
                fill
                sizes="(max-width: 640px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-hair-900/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="touch-target rounded-full bg-surface-primary/90 p-3 text-hair-900 shadow-md">
                  <ZoomIn className="h-5 w-5" />
                </span>
              </div>
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-hair-900/80 to-transparent p-3 text-surface-primary text-xs font-medium">
                <p className="truncate">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal Acessível */}
      {selectedImageIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-hair-900/90 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Visualização ampliada da foto"
        >
          {/* Botão Fechar */}
          <button
            onClick={() => setSelectedImageIndex(null)}
            className="touch-target absolute top-6 right-6 rounded-full bg-surface-primary/20 p-2.5 text-white hover:bg-surface-primary/40 transition-colors z-20"
            aria-label="Fechar ampliação"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Botão Anterior */}
          <button
            onClick={() =>
              setSelectedImageIndex((prev) =>
                prev !== null ? (prev - 1 + images.length) % images.length : null
              )
            }
            className="touch-target absolute left-4 sm:left-8 rounded-full bg-surface-primary/20 p-3 text-white hover:bg-surface-primary/40 transition-colors z-20"
            aria-label="Foto anterior"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Imagem Ampliada com Legenda */}
          <div className="relative max-h-[85vh] max-w-4xl w-full flex flex-col items-center">
            <div className="relative h-[65vh] w-full">
              <Image
                src={images[selectedImageIndex].imageUrl}
                alt={images[selectedImageIndex].caption}
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </div>
            <p className="mt-4 text-center text-sm font-medium text-surface-primary max-w-md">
              {images[selectedImageIndex].caption}
            </p>
          </div>

          {/* Botão Próximo */}
          <button
            onClick={() =>
              setSelectedImageIndex((prev) => (prev !== null ? (prev + 1) % images.length : null))
            }
            className="touch-target absolute right-4 sm:right-8 rounded-full bg-surface-primary/20 p-3 text-white hover:bg-surface-primary/40 transition-colors z-20"
            aria-label="Próxima foto"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}
