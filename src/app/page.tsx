import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { getProducts } from "@/lib/dataService";
import { AUDIENCE_PATHS } from "@/data/audiences";
import { isSeasonalCampaignActive } from "@/data/seasonalCampaign";
import {
  AboutVal,
  FactsStrip,
  HowItWorks,
  ProductShowcase,
} from "@/components/sections/SharedSections";
import InstagramProof from "@/components/home/InstagramProof";

// Recalcula a página a cada hora para o tema de festas sair sozinho na data final.
export const revalidate = 3600;

export default async function HomePage() {
  const featuredProducts = await getProducts({ featuredOnly: true });
  const festive = isSeasonalCampaignActive();

  return (
    <>
      {/* 1. Abertura: o que é, para quem é, e as duas portas de entrada */}
      <section className="pb-16 pt-10 sm:pb-24 sm:pt-16">
        <div className="container-page">
          <div className="max-w-4xl">
            <p className="eyebrow">VLR Cabelos · há mais de 10 anos</p>
            <h1 className="display-xl mt-4 text-hair-900">
              Cabelo humano do Sul, <em className="text-gold">selecionado</em> por quem entende.
            </h1>
            <p className="lead mt-6 max-w-2xl">
              Mega hair 100% humano, sem misturas — para quem quer se transformar e para salões que
              precisam de uma fornecedora de confiança. Envio para todo o Brasil.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:mt-14 md:grid-cols-2 md:gap-6">
            <PathCard
              href={AUDIENCE_PATHS.retail.href}
              eyebrow={festive ? "Especial festas de fim de ano" : "Varejo"}
              title={AUDIENCE_PATHS.retail.title}
              description={AUDIENCE_PATHS.retail.description}
              cta={AUDIENCE_PATHS.retail.cta}
              image="/images/products/cabelo-do-sul-loiro-perolado.png"
              imageAlt="Cabelo humano do Sul loiro perolado"
              festive={festive}
            />
            <PathCard
              href={AUDIENCE_PATHS.wholesale.href}
              eyebrow="Atacado"
              title={AUDIENCE_PATHS.wholesale.title}
              description={AUDIENCE_PATHS.wholesale.description}
              cta={AUDIENCE_PATHS.wholesale.cta}
              image="/images/val-cherri/hero-cabelos-do-sul-v3.png"
              imageAlt="Lotes de cabelo humano do Sul para salões"
            />
          </div>

          <div className="mt-14 sm:mt-20">
            <FactsStrip />
          </div>
        </div>
      </section>

      {/* 2. Vitrine */}
      <ProductShowcase
        products={featuredProducts}
        eyebrow="Em destaque"
        title="Cabelos do Sul para escolher hoje"
        description="Os valores são enviados no orçamento, de acordo com comprimento, cor e quantidade."
      />

      {/* 3. Como comprar */}
      <HowItWorks
        eyebrow="Como funciona"
        title="Do catálogo ao seu endereço"
        steps={[
          {
            title: "Escolha os fios",
            text: "Veja o catálogo e separe cor, comprimento e método. Se tiver dúvida, a Val ajuda pelo WhatsApp.",
          },
          {
            title: "Receba o orçamento",
            text: "Seu pedido chega ao WhatsApp da VLR. Valores, pagamento e frete são combinados direto com a Val.",
          },
          {
            title: "Receba em casa ou no salão",
            text: "Enviamos para todo o Brasil. O prazo é combinado no atendimento, de acordo com a sua cidade.",
          },
        ]}
      />

      {/* 4. Quem está por trás */}
      <AboutVal />

      {/* 5. Prova: o estoque real do Instagram */}
      <InstagramProof />
    </>
  );
}

function PathCard({
  href,
  eyebrow,
  title,
  description,
  cta,
  image,
  imageAlt,
  festive = false,
}: {
  href: string;
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  image: string;
  imageAlt: string;
  festive?: boolean;
}) {
  return (
    <Link
      href={href}
      className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-3xl bg-espresso p-6 text-white sm:min-h-[460px] sm:p-10"
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/55 to-transparent" />
      {festive && <div className="festive-sparkle absolute inset-0 opacity-70" aria-hidden="true" />}

      <div className="relative">
        <p className="inline-flex items-center gap-1.5 text-[13px] text-gold-light">
          {festive && <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
          {eyebrow}
        </p>
        <h2 className="mt-2 font-serif text-4xl sm:text-5xl">{title}</h2>
        <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-champagne-100/85">{description}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium">
          {cta}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
