"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/common/Icons";
import { PLACEHOLDER_SETTINGS } from "@/data/placeholders";
import { WHATSAPP_MESSAGES } from "@/data/audiences";
import { isSeasonalCampaignActive } from "@/data/seasonalCampaign";
import { generateGeneralWhatsAppLink } from "@/lib/whatsapp";
import { trackConversionEvent } from "@/lib/analytics";

/**
 * Barra fixa no rodapé da tela do celular com a ação principal da página.
 * - Atacado: pedir a tabela.
 * - Demais páginas: ver o catálogo e pedir orçamento.
 * Fica oculta no produto e no pedido, que já têm seus próprios botões.
 */
export default function MobileActionBar() {
  const pathname = usePathname();

  if (pathname.startsWith("/produto") || pathname.startsWith("/carrinho")) {
    return null;
  }

  const isWholesale = pathname.startsWith("/atacado");
  const message = isWholesale
    ? WHATSAPP_MESSAGES.wholesale
    : isSeasonalCampaignActive()
      ? WHATSAPP_MESSAGES.retailFestive
      : WHATSAPP_MESSAGES.retail;
  const waLink = generateGeneralWhatsAppLink(PLACEHOLDER_SETTINGS.whatsappNumber, message);

  return (
    <>
      <div className="h-[76px] lg:hidden" aria-hidden="true" />
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border-subtle bg-surface-primary/95 px-4 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 shadow-bar backdrop-blur-md lg:hidden">
        <div className="flex gap-3">
          {isWholesale ? (
            <Link href="#tabela" className="btn-primary flex-1 px-4">
              Pedir tabela
            </Link>
          ) : (
            <Link href="/catalogo" className="btn-outline flex-1 px-4">
              Ver cabelos
            </Link>
          )}
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversionEvent("Contact", {
                location: "Mobile_Action_Bar",
                audience: isWholesale ? "atacado" : "varejo",
              })
            }
            className="btn-whatsapp flex-1 px-4"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {isWholesale ? "WhatsApp" : "Orçamento"}
          </a>
        </div>
      </div>
    </>
  );
}
