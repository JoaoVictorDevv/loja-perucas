import React from "react";
import Link from "next/link";
import { Truck } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/common/Icons";
import { CONFIRMED_INFO } from "@/data/confirmedInfo";
import { PLACEHOLDER_SETTINGS } from "@/data/placeholders";
import { generateGeneralWhatsAppLink } from "@/lib/whatsapp";

export default function Footer() {
  const waLink = generateGeneralWhatsAppLink(PLACEHOLDER_SETTINGS.whatsappNumber);

  return (
    <footer className="border-t border-border-subtle bg-surface-secondary text-hair-800">
      {/* Banner de Aviso de Envio para Todo o Brasil */}
      <div className="border-b border-border-subtle bg-champagne-100/60 py-4 px-4 text-center">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 text-xs sm:text-sm font-medium text-hair-900">
          <Truck className="h-4 w-4 text-gold shrink-0" />
          <span>{CONFIRMED_INFO.shippingNotice} • Atendimento no Atacado e Varejo</span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Coluna 1: Marca & Propósito */}
          <div className="space-y-4 md:col-span-2">
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl font-bold tracking-wider text-hair-900">
                VLR CABELOS
              </span>
              <p className="text-xs uppercase tracking-[0.2em] text-hair-500">
                Cabelos Humanos & Mega Hair
              </p>
            </Link>
            <p className="text-sm text-hair-600 max-w-md leading-relaxed">
              Trabalhamos exclusivamente com cabelos 100% humanos rigorosamente selecionados para proporcionar naturalidade, confiança e valorização da autoestima feminina. Mais de 10 anos de experiência no mercado capilar.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <a
                href={CONFIRMED_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="touch-target rounded-full p-2 text-hair-700 hover:bg-champagne-200 hover:text-hair-900 transition-colors"
                aria-label="Instagram da VLR Cabelos (@val.cherrii)"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="touch-target rounded-full p-2 text-hair-700 hover:bg-emerald-100 hover:text-whatsapp transition-colors"
                aria-label="WhatsApp de Atendimento VLR Cabelos"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Coluna 2: Navegação Rápida */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-hair-900 mb-4">
              Navegação
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-hair-600 hover:text-gold transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link href="/catalogo" className="text-hair-600 hover:text-gold transition-colors">
                  Catálogo Completo
                </Link>
              </li>
              <li>
                <Link href="/#sobre" className="text-hair-600 hover:text-gold transition-colors">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link href="/#diferenciais" className="text-hair-600 hover:text-gold transition-colors">
                  Nossos Diferenciais
                </Link>
              </li>
              <li>
                <Link href="/#galeria" className="text-hair-600 hover:text-gold transition-colors">
                  Galeria de Resultados
                </Link>
              </li>
              <li>
                <Link href="/#avaliacoes" className="text-hair-600 hover:text-gold transition-colors">
                  Depoimentos de Clientes
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Atendimento & Transparência */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-hair-900 mb-4">
              Atendimento
            </h3>
            <p className="text-sm text-hair-600 mb-3 leading-relaxed">
              Tire dúvidas sobre métodos de mega hair, gramaturas e nuances com nossa consultoria:
            </p>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-whatsapp hover:underline mb-4"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Atendimento via WhatsApp
            </a>
            <p className="text-xs text-hair-500">
              Instagram:{" "}
              <a
                href={CONFIRMED_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-hair-700 hover:text-gold"
              >
                {CONFIRMED_INFO.instagramHandle}
              </a>
            </p>
          </div>
        </div>

        {/* Rodapé inferior com aviso legal de modelo de negócio */}
        <div className="mt-12 border-t border-border-subtle pt-6 text-center text-xs text-hair-500 space-y-2">
          <p>
            © {new Date().getFullYear()} VLR Cabelos. Todos os direitos reservados.
          </p>
          <p className="max-w-2xl mx-auto text-[11px] text-hair-400">
            {CONFIRMED_INFO.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
