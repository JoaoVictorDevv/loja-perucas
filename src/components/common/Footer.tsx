import React from "react";
import Link from "next/link";
import { InstagramIcon, WhatsAppIcon } from "@/components/common/Icons";
import { CONFIRMED_INFO } from "@/data/confirmedInfo";
import { PLACEHOLDER_SETTINGS } from "@/data/placeholders";
import { WHATSAPP_MESSAGES } from "@/data/audiences";
import { generateGeneralWhatsAppLink } from "@/lib/whatsapp";

export default function Footer() {
  const waLink = generateGeneralWhatsAppLink(
    PLACEHOLDER_SETTINGS.whatsappNumber,
    WHATSAPP_MESSAGES.general
  );
  const year = new Date().getFullYear();

  return (
    <footer className="bg-espresso text-champagne-100">
      <div className="container-page py-14 sm:py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="font-serif text-3xl text-white">
              VLR Cabelos
            </Link>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-champagne-200/80">
              Cabelo 100% humano do Sul, sem misturas. Mais de 10 anos de experiência, atendendo no
              varejo e no atacado, com envio para todo o Brasil.
            </p>
          </div>

          <nav className="md:col-span-3" aria-label="Links do rodapé">
            <h2 className="text-[13px] text-gold-light">Navegue</h2>
            <ul className="mt-4 space-y-3 text-[15px]">
              <li><Link href="/varejo" className="hover:text-white">Para você</Link></li>
              <li><Link href="/atacado" className="hover:text-white">Atacado para salões</Link></li>
              <li><Link href="/catalogo" className="hover:text-white">Catálogo</Link></li>
              <li><Link href="/#sobre" className="hover:text-white">Sobre a Val</Link></li>
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="text-[13px] text-gold-light">Atendimento</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-champagne-200/80">
              Orçamentos, valores e frete são combinados direto pelo WhatsApp.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-outline-light min-h-[44px] px-5 text-sm">
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href={CONFIRMED_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light min-h-[44px] px-5 text-sm"
              >
                <InstagramIcon className="h-4 w-4" />
                {CONFIRMED_INFO.instagramHandle}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-[13px] text-champagne-200/60 sm:flex-row sm:justify-between">
          <p>© {year} {CONFIRMED_INFO.companyName}. Todos os direitos reservados.</p>
          <p>O site é um catálogo: nenhum pagamento é feito por aqui.</p>
        </div>
      </div>
    </footer>
  );
}
