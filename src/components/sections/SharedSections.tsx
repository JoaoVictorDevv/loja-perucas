import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import ProductCard from "@/components/catalog/ProductCard";
import { InstagramIcon } from "@/components/common/Icons";
import { CONFIRMED_INFO } from "@/data/confirmedInfo";
import { PRODUCT_LINES } from "@/data/audiences";
import type { Product } from "@/types/product";

/* -------------------------------------------------------------------------- */
/* Cabeçalho de seção                                                         */
/* -------------------------------------------------------------------------- */
export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  light = false,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  action?: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className="mb-10 flex flex-col gap-5 sm:mb-14 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {eyebrow && <p className={light ? "eyebrow-light" : "eyebrow"}>{eyebrow}</p>}
        <h2 className={`display-lg mt-3 ${light ? "text-white" : "text-hair-900"}`}>{title}</h2>
        {description && (
          <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? "text-champagne-200/80" : "text-hair-600"}`}>
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Fatos confirmados — aparecem uma única vez por página                      */
/* -------------------------------------------------------------------------- */
const FACTS = [
  { value: "100%", label: "cabelo humano do Sul, sem misturas" },
  { value: "+10", label: "anos de experiência com mega hair" },
  { value: "2", label: "formas de comprar: varejo e atacado" },
  { value: "Brasil", label: "envio para todo o país" },
];

export function FactsStrip({ light = false }: { light?: boolean }) {
  return (
    <dl
      className={`grid grid-cols-2 gap-y-6 border-y py-8 sm:grid-cols-4 ${
        light ? "border-white/10" : "border-border-subtle"
      }`}
    >
      {FACTS.map((fact) => (
        <div key={fact.label} className="flex flex-col gap-1 px-1 sm:px-6 sm:first:pl-0">
          <dt className={`text-[13px] ${light ? "text-champagne-200/70" : "text-hair-500"}`}>{fact.label}</dt>
          <dd className={`order-first font-serif text-4xl sm:text-5xl ${light ? "text-white" : "text-hair-900"}`}>
            {fact.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/* -------------------------------------------------------------------------- */
/* Linhas de produto (categorias) — trilho horizontal no celular              */
/* -------------------------------------------------------------------------- */
export function ProductLines({ light = false }: { light?: boolean }) {
  return (
    <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-5">
      {PRODUCT_LINES.map((line) => (
        <Link
          key={line.slug}
          href={`/catalogo?categoria=${line.slug}`}
          className="group w-[68%] shrink-0 snap-start sm:w-auto"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-champagne-100">
            <Image
              src={line.image}
              alt={`Linha ${line.name}`}
              fill
              sizes="(max-width: 640px) 70vw, (max-width: 1024px) 33vw, 20vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </div>
          <h3 className={`mt-4 text-[17px] font-medium ${light ? "text-white" : "text-hair-900"}`}>{line.name}</h3>
          <p className={`mt-1 text-sm ${light ? "text-champagne-200/70" : "text-hair-500"}`}>{line.note}</p>
        </Link>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Vitrine de produtos                                                        */
/* -------------------------------------------------------------------------- */
export function ProductShowcase({
  products,
  eyebrow,
  title,
  description,
}: {
  products: Product[];
  eyebrow: string;
  title: string;
  description?: string;
}) {
  if (products.length === 0) return null;
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
          action={
            <Link href="/catalogo" className="link-arrow shrink-0">
              Ver catálogo completo <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {products.slice(0, 4).map((product, idx) => (
            <ProductCard key={product.id} product={product} priorityImage={idx === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Como funciona — passos numerados (a ordem importa)                         */
/* -------------------------------------------------------------------------- */
export function HowItWorks({
  eyebrow,
  title,
  steps,
}: {
  eyebrow: string;
  title: string;
  steps: { title: string; text: string }[];
}) {
  return (
    <section className="section bg-surface-secondary">
      <div className="container-page">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <ol className="grid gap-10 sm:grid-cols-3 sm:gap-8">
          {steps.map((step, idx) => (
            <li key={step.title} className="border-t border-hair-900/15 pt-6">
              <span className="font-serif text-5xl text-gold">{idx + 1}</span>
              <h3 className="mt-4 text-lg font-medium text-hair-900">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-hair-600">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Sobre a Val                                                                */
/* -------------------------------------------------------------------------- */
export function AboutVal() {
  return (
    <section id="sobre" className="section scroll-mt-28">
      <div className="container-page grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="relative aspect-[1145/1374] overflow-hidden rounded-3xl bg-champagne-100 lg:col-span-5">
          <Image
            src="/images/val-cherri/val-cherri-quem-sou-eu-v2.png"
            alt="Val Cherri, fundadora da VLR Cabelos"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
          />
        </div>
        <div className="lg:col-span-7">
          <p className="eyebrow">Quem escolhe os fios</p>
          <h2 className="display-lg mt-3 text-hair-900">
            Prazer, Val Cherri.
          </h2>
          <div className="mt-6 max-w-xl space-y-4 text-base leading-relaxed text-hair-600 sm:text-lg">
            <p>
              Paranaense, mãe e empresária, a Val é especialista em cabelo humano do Sul e fornece fios
              100% naturais, sem misturas.
            </p>
            <p>
              Há mais de 10 anos ela atende no varejo e no atacado: clientes que querem se transformar e
              salões que precisam de uma fornecedora de confiança, em todo o Brasil.
            </p>
          </div>
          <a
            href={CONFIRMED_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline mt-8"
          >
            <InstagramIcon className="h-5 w-5" />
            Acompanhar no Instagram {CONFIRMED_INFO.instagramHandle}
          </a>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Perguntas frequentes — <details> nativo, acessível e leve                  */
/* -------------------------------------------------------------------------- */
export function Faq({
  title = "Perguntas frequentes",
  items,
}: {
  title?: string;
  items: { q: string; a: string }[];
}) {
  return (
    <section className="section">
      <div className="container-page grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow">Dúvidas</p>
          <h2 className="display-lg mt-3 text-hair-900">{title}</h2>
        </div>
        <div className="lg:col-span-8">
          {items.map((item) => (
            <details key={item.q} className="group border-b border-border-subtle py-5 first:border-t">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[17px] font-medium text-hair-900 [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus className="h-5 w-5 shrink-0 text-hair-500 transition-transform group-open:rotate-45" />
              </summary>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-hair-600">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
