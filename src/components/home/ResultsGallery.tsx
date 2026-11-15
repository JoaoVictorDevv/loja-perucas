import React from "react";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, PackageCheck } from "lucide-react";
import { CONFIRMED_INFO } from "@/data/confirmedInfo";
import { InstagramIcon } from "@/components/common/Icons";

const cleanStockImages = [
  {
    src: "/images/products/cabelo-do-sul-loiro-perolado.png",
    alt: "Cabelo humano do Sul em loiro perolado",
  },
  {
    src: "/images/products/cabelo-do-sul-fita-morena-iluminada.png",
    alt: "Cabelo humano do Sul em fita morena iluminada",
  },
  {
    src: "/images/products/cabelo-do-sul-ondulado-natural.png",
    alt: "Cabelo humano do Sul com ondas naturais",
  },
  {
    src: "/images/products/cabelo-do-sul-cacheado-3a-3b.png",
    alt: "Cabelo humano do Sul com cachos 3A e 3B",
  },
];

export default function ResultsGallery() {
  return (
    <section id="galeria" className="brand-paper scroll-mt-24 border-y border-border-subtle py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <div className="relative min-h-[520px] overflow-hidden rounded-[2rem] border border-border-subtle bg-hair-900 shadow-card lg:col-span-5">
            <Image
              src="/images/products/cabelo-do-sul-virgem-castanho.png"
              alt="Lotes de cabelo humano do Sul virgem em castanho natural"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center"
            />
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Direto do Instagram</span>
            <h2 className="mt-3 max-w-2xl font-serif text-4xl font-medium leading-tight text-hair-900 sm:text-5xl">
              O estoque que você vê é o estoque da Val
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-hair-600 sm:text-base">
              Lotes reais de cabelos humanos do Sul, apresentados com transparência no Instagram. Texturas, tonalidades e quantidades podem variar conforme a disponibilidade.
            </p>

            <div className="mt-8 grid aspect-[2/1] grid-cols-4 overflow-hidden rounded-2xl border border-border-subtle bg-surface-card shadow-card sm:aspect-[4.4/1]">
              {cleanStockImages.map((image) => (
                <div key={image.src} className="relative min-w-0 border-r border-white/60 last:border-r-0">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 640px) 25vw, (max-width: 1024px) 25vw, 15vw"
                    className="object-cover object-center"
                  />
                </div>
              ))}
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-xl border border-border-subtle bg-surface-card/80 p-4">
                <PackageCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <h3 className="text-sm font-semibold text-hair-900">Lotes renovados</h3>
                  <p className="mt-1 text-xs leading-relaxed text-hair-500">Consulte disponibilidade, comprimento e gramatura pelo WhatsApp.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-border-subtle bg-surface-card/80 p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <h3 className="text-sm font-semibold text-hair-900">Sem misturas</h3>
                  <p className="mt-1 text-xs leading-relaxed text-hair-500">Fios 100% naturais selecionados pela especialista.</p>
                </div>
              </div>
            </div>

            <a
              href={CONFIRMED_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="touch-target mt-7 inline-flex w-fit items-center gap-2 rounded-full border border-border-strong bg-surface-card px-5 py-3 text-xs font-semibold uppercase tracking-wider text-hair-900 transition-colors hover:border-gold hover:text-gold"
            >
              <InstagramIcon className="h-4 w-4" />
              Ver estoque no Instagram
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
