import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/Icons";
import WholesaleForm from "@/components/atacado/WholesaleForm";
import {
  AboutVal,
  FactsStrip,
  Faq,
  HowItWorks,
  ProductLines,
  SectionHeading,
} from "@/components/sections/SharedSections";
import { generateGeneralWhatsAppLink } from "@/lib/whatsapp";
import { PLACEHOLDER_SETTINGS } from "@/data/placeholders";
import { WHATSAPP_MESSAGES } from "@/data/audiences";

export const metadata: Metadata = {
  title: "Atacado de cabelo humano do Sul para salões | VLR Cabelos",
  description:
    "Fornecedora de cabelo 100% humano do Sul para salões e profissionais. Peça a tabela de atacado pelo WhatsApp. Envio para todo o Brasil.",
};

const WHOLESALE_BENEFITS = [
  {
    title: "Fio que você pode garantir à cliente",
    text: "Cabelo 100% humano do Sul, sem misturas. É o que você vai aplicar e indicar com segurança.",
  },
  {
    title: "Lotes reais, à vista",
    text: "Os lotes disponíveis aparecem no Instagram da Val. Você sabe o que está comprando antes de pedir.",
  },
  {
    title: "Negociação direta",
    text: "Sem intermediários: condições, pagamento e frete são combinados com a própria Val pelo WhatsApp.",
  },
  {
    title: "Envio para todo o Brasil",
    text: "Atendemos salões e profissionais de qualquer estado, com envio combinado no atendimento.",
  },
];

const WHOLESALE_FAQ = [
  {
    q: "Quem pode comprar no atacado?",
    a: "Salões de beleza, cabeleireiras autônomas e revendas de cabelo. Conte no pedido qual é o seu perfil.",
  },
  {
    q: "Existe pedido mínimo?",
    a: "As condições do atacado, incluindo quantidades, vêm na tabela que a Val envia pelo WhatsApp.",
  },
  {
    q: "Posso escolher cores e comprimentos?",
    a: "Sim. Diga no pedido as linhas, cores e comprimentos que mais saem no seu salão e a Val confirma a disponibilidade.",
  },
  {
    q: "Como funcionam pagamento e frete?",
    a: "São combinados direto com a Val, pelo WhatsApp. O site não faz cobranças.",
  },
];

export default function WholesalePage() {
  const waLink = generateGeneralWhatsAppLink(PLACEHOLDER_SETTINGS.whatsappNumber, WHATSAPP_MESSAGES.wholesale);

  return (
    <>
      {/* 1. Abertura — tom profissional, objetivo: pedir a tabela */}
      <section className="pb-16 pt-10 sm:pb-24 sm:pt-16">
        <div className="container-page grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="eyebrow">Atacado para salões e profissionais</p>
            <h1 className="display-xl mt-4 text-hair-900">
              A fornecedora de cabelo do Sul do seu salão.
            </h1>
            <p className="lead mt-6 max-w-xl">
              Há mais de 10 anos atendendo profissionais com cabelo 100% humano do Sul, sem misturas.
              Peça a tabela de atacado e negocie direto com a Val.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="#tabela" className="btn-primary">
                Pedir tabela de atacado <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <WhatsAppIcon className="h-5 w-5 text-whatsapp" />
                Falar no WhatsApp
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-champagne-100 lg:col-span-6 lg:aspect-[5/4]">
            <Image
              src="/images/val-cherri/hero-cabelos-do-sul-v3.png"
              alt="Lotes de cabelo humano do Sul da VLR Cabelos"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="container-page mt-14 sm:mt-20">
          <FactsStrip />
        </div>
      </section>

      {/* 2. O que o salão ganha */}
      <section className="section bg-espresso text-white">
        <div className="container-page">
          <SectionHeading
            light
            eyebrow="Por que comprar da VLR"
            title="O que muda para o seu salão"
          />
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {WHOLESALE_BENEFITS.map((benefit) => (
              <div key={benefit.title} className="border-t border-white/15 pt-6">
                <h3 className="text-lg font-medium">{benefit.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-champagne-200/80">{benefit.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Linhas disponíveis */}
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Linhas"
            title="Linhas disponíveis no atacado"
            description="Disponibilidade de cores e comprimentos muda a cada lote. Consulte o que tem hoje."
            action={
              <Link href="/catalogo" className="link-arrow shrink-0">
                Ver o catálogo <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
          <ProductLines />
        </div>
      </section>

      {/* 4. Como funciona */}
      <HowItWorks
        eyebrow="Como funciona"
        title="Do pedido de tabela ao estoque do salão"
        steps={[
          {
            title: "Peça a tabela",
            text: "Preencha o pedido abaixo. A mensagem chega pronta ao WhatsApp da Val.",
          },
          {
            title: "Escolha os lotes",
            text: "Com a tabela em mãos, escolha linhas, cores e comprimentos. A Val confirma a disponibilidade.",
          },
          {
            title: "Receba no salão",
            text: "Pagamento e frete são combinados no atendimento. Enviamos para todo o Brasil.",
          },
        ]}
      />

      {/* 5. Pedido de tabela */}
      <section id="tabela" className="section scroll-mt-28">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow">Tabela de atacado</p>
            <h2 className="display-lg mt-3 text-hair-900">Receba as condições no seu WhatsApp.</h2>
            <p className="mt-4 text-base leading-relaxed text-hair-600 sm:text-lg">
              Conte um pouco sobre o seu negócio e quais linhas interessam. A Val responde com a tabela e
              as condições de atacado.
            </p>
          </div>
          <div className="lg:col-span-7">
            <WholesaleForm />
          </div>
        </div>
      </section>

      {/* 6. Quem atende */}
      <AboutVal />

      {/* 7. Dúvidas */}
      <Faq title="Dúvidas sobre o atacado" items={WHOLESALE_FAQ} />
    </>
  );
}
