import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/Icons";
import FestiveCountdown from "@/components/varejo/FestiveCountdown";
import HairFinder from "@/components/varejo/HairFinder";
import {
  AboutVal,
  Faq,
  HowItWorks,
  ProductLines,
  ProductShowcase,
  SectionHeading,
} from "@/components/sections/SharedSections";
import { getProducts } from "@/lib/dataService";
import { generateGeneralWhatsAppLink } from "@/lib/whatsapp";
import { PLACEHOLDER_SETTINGS } from "@/data/placeholders";
import { WHATSAPP_MESSAGES } from "@/data/audiences";
import { isSeasonalCampaignActive } from "@/data/seasonalCampaign";

// Recalcula a página a cada hora para o tema de festas sair sozinho na data final.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Cabelo humano do Sul para você | VLR Cabelos",
  description:
    "Escolha seu mega hair 100% humano do Sul e receba o orçamento pelo WhatsApp. Envio para todo o Brasil.",
};

const RETAIL_FAQ = [
  {
    q: "O cabelo é mesmo 100% humano?",
    a: "Sim. A VLR trabalha só com cabelo humano do Sul, sem misturas.",
  },
  {
    q: "Por que não aparece o preço no site?",
    a: "O valor depende do comprimento, da cor e da quantidade. Você monta o pedido e recebe o orçamento pelo WhatsApp.",
  },
  {
    q: "Vocês enviam para a minha cidade?",
    a: "Sim, o envio é para todo o Brasil. O prazo e o frete são combinados no atendimento, de acordo com o seu endereço.",
  },
  {
    q: "Não sei qual cabelo escolher. E agora?",
    a: "Faça o guia \"Qual cabelo é pra mim?\" nesta página ou chame a Val no WhatsApp: ela ajuda a escolher cor, comprimento e método para o seu cabelo.",
  },
];

export default async function RetailPage() {
  const festive = isSeasonalCampaignActive();
  const products = await getProducts({ featuredOnly: true });
  const waLink = generateGeneralWhatsAppLink(
    PLACEHOLDER_SETTINGS.whatsappNumber,
    festive ? WHATSAPP_MESSAGES.retailFestive : WHATSAPP_MESSAGES.retail
  );

  return (
    <>
      {/* 1. Abertura — tema de festas em dezembro, versão permanente no resto do ano */}
      <section className={`relative overflow-hidden ${festive ? "festive-bg" : "bg-espresso"} text-white`}>
        <div className="absolute inset-0 lg:left-1/2">
          <Image
            src="/images/val-cherri/hero-cabelos-do-sul-v3.png"
            alt="Cabelo humano do Sul da VLR Cabelos"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover opacity-45 lg:opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/70 to-espresso/20 lg:bg-gradient-to-r lg:from-espresso lg:via-espresso/30 lg:to-transparent" />
        </div>
        {festive && <div className="festive-sparkle absolute inset-0" aria-hidden="true" />}

        <div className="container-page relative flex min-h-[calc(100svh-180px)] flex-col justify-end py-14 sm:min-h-[620px] sm:justify-center lg:py-24">
          <div className="max-w-xl">
            {festive && <FestiveCountdown />}
            <p className="eyebrow-light mt-6">{festive ? "Especial festas de fim de ano" : "Para você"}</p>
            <h1 className="display-xl mt-3">
              {festive ? (
                <>
                  Chegue linda ao <em className="text-gold-light">Natal</em> e ao Réveillon.
                </>
              ) : (
                <>
                  Seu cabelo, sua <em className="text-gold-light">transformação</em>.
                </>
              )}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-champagne-100/85 sm:text-lg">
              {festive
                ? "As festas ficam nas fotos e na memória. Escolha agora seu cabelo humano do Sul e receba o orçamento pelo WhatsApp — assim dá tempo de aplicar antes das comemorações."
                : "Mega hair 100% humano do Sul, sem misturas. Escolha cor, comprimento e método e receba o orçamento pelo WhatsApp."}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-gold">
                <WhatsAppIcon className="h-5 w-5" />
                {festive ? "Quero meu cabelo para as festas" : "Pedir orçamento"}
              </a>
              <Link href="/catalogo" className="btn-outline-light">
                Ver os cabelos
              </Link>
            </div>
            <a href="#guia" className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 text-[15px] text-champagne-100/85 underline-offset-4 hover:text-white hover:underline">
              Não sabe qual escolher? Faça o guia em 1 minuto <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. Por que agora — só na campanha de festas */}
      {festive && (
        <section className="section">
          <div className="container-page">
            <SectionHeading
              eyebrow="Por que pedir agora"
              title="Dezembro passa rápido. Seu cabelo não precisa esperar."
            />
            <div className="grid gap-10 sm:grid-cols-3 sm:gap-8">
              {[
                {
                  title: "Dá tempo de receber",
                  text: "O envio é para todo o Brasil. Pedindo com antecedência, o cabelo chega com folga antes das festas.",
                },
                {
                  title: "Dá tempo de aplicar",
                  text: "Agende sua cabeleireira com calma, sem correria na semana do Natal ou do Réveillon.",
                },
                {
                  title: "Você aparece em todas as fotos",
                  text: "Ceia, virada, viagem de fim de ano: são os dias em que você mais quer se sentir bonita.",
                },
              ].map((item) => (
                <div key={item.title} className="border-t border-hair-900/15 pt-6">
                  <h3 className="text-lg font-medium text-hair-900">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-hair-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. Linhas */}
      <section className={`section ${festive ? "bg-surface-secondary" : ""}`}>
        <div className="container-page">
          <SectionHeading
            eyebrow="Escolha pelo seu estilo"
            title={festive ? "Qual vai ser o seu look de festa?" : "Encontre o seu cabelo"}
            description="Todos os fios são humanos do Sul. Escolha a cor, a textura e o preparo para o seu método de aplicação."
          />
          <ProductLines />
        </div>
      </section>

      {/* 4. Guia "qual cabelo é pra mim" */}
      <section id="guia" className="section scroll-mt-24">
        <div className="container-page grid gap-2 lg:grid-cols-[1fr_1.4fr] lg:items-start lg:gap-16">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="Guia rápido"
              title="Qual cabelo é pra mim?"
              description="Responda quatro perguntas e veja as linhas que combinam com você. As respostas seguem prontas para a Val no WhatsApp."
            />
          </div>
          <HairFinder festive={festive} />
        </div>
      </section>

      {/* 5. Vitrine */}
      <ProductShowcase products={products} eyebrow="Em destaque" title="Os cabelos para escolher hoje" />

      {/* 6. Como funciona */}
      <HowItWorks
        eyebrow="Como comprar"
        title="Três passos até o seu cabelo novo"
        steps={[
          {
            title: "Monte seu pedido",
            text: "Escolha os cabelos no catálogo, com cor e comprimento. Pode ser mais de um.",
          },
          {
            title: "Receba o orçamento",
            text: "Seu pedido chega pronto ao WhatsApp da Val, que confirma valores, pagamento e frete.",
          },
          {
            title: "Receba em casa",
            text: "Enviamos para todo o Brasil. É só levar para a sua cabeleireira aplicar.",
          },
        ]}
      />

      {/* 7. Quem atende */}
      <AboutVal />

      {/* 8. Dúvidas */}
      <Faq items={RETAIL_FAQ} />

      {/* 9. Chamada final */}
      <section className={`${festive ? "festive-bg" : "bg-espresso"} relative overflow-hidden text-white`}>
        {festive && <div className="festive-sparkle absolute inset-0" aria-hidden="true" />}
        <div className="container-page section relative text-center">
          <h2 className="display-lg mx-auto max-w-3xl">
            {festive ? "Sua melhor versão para fechar o ano." : "Pronta para a sua transformação?"}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-champagne-100/80 sm:text-lg">
            Fale com a Val, tire suas dúvidas e receba o orçamento do seu cabelo pelo WhatsApp.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-gold">
              <WhatsAppIcon className="h-5 w-5" />
              {festive ? "Garantir meu cabelo para as festas" : "Falar com a Val"}
            </a>
            <Link href="/catalogo" className="btn-outline-light">
              Ver o catálogo <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
