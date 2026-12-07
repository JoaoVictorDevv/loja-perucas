import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CONFIRMED_INFO } from "@/data/confirmedInfo";
import { InstagramIcon } from "@/components/common/Icons";

const STOCK_IMAGES = [
  { src: "/images/products/cabelo-do-sul-virgem-castanho.png", alt: "Cabelo humano do Sul virgem castanho" },
  { src: "/images/products/cabelo-do-sul-loiro-perolado.png", alt: "Cabelo humano do Sul loiro perolado" },
  { src: "/images/products/cabelo-do-sul-ondulado-natural.png", alt: "Cabelo humano do Sul ondulado" },
  { src: "/images/products/cabelo-do-sul-cacheado-3a-3b.png", alt: "Cabelo humano do Sul cacheado 3A/3B" },
];

/** Prova de transparência: o estoque mostrado é o mesmo do Instagram da Val. */
export default function InstagramProof() {
  return (
    <section className="section bg-surface-secondary">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Direto do Instagram</p>
            <h2 className="display-lg mt-3 text-hair-900">O estoque que você vê é o estoque da Val.</h2>
            <p className="mt-4 text-base leading-relaxed text-hair-600 sm:text-lg">
              Os lotes são mostrados no Instagram. Cores, comprimentos e quantidades mudam conforme a
              disponibilidade — confirme no WhatsApp antes de fechar.
            </p>
          </div>
          <a
            href={CONFIRMED_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary shrink-0"
          >
            <InstagramIcon className="h-5 w-5" />
            Ver {CONFIRMED_INFO.instagramHandle}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {STOCK_IMAGES.map((image) => (
            <div key={image.src} className="relative aspect-square overflow-hidden rounded-2xl bg-champagne-100">
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 640px) 50vw, 25vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
