"use client";

import React from "react";
import { WhatsAppIcon } from "@/components/common/Icons";
import { PLACEHOLDER_SETTINGS } from "@/data/placeholders";
import { generateGeneralWhatsAppLink } from "@/lib/whatsapp";
import { trackConversionEvent } from "@/lib/analytics";

export default function WhatsAppFloatingButton() {
  const waLink = generateGeneralWhatsAppLink(
    PLACEHOLDER_SETTINGS.whatsappNumber,
    "Olá! Estou navegando pelo site da VLR Cabelos e gostaria de tirar uma dúvida sobre os produtos."
  );

  const handleClick = () => {
    trackConversionEvent("Contact", {
      location: "Floating_Button",
      cta: "WhatsApp Floating Button",
    });
  };

  return (
    <aside aria-label="Atendimento rápido pelo WhatsApp">
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className="touch-target fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-floating hover:bg-whatsapp-hover hover:scale-105 active:scale-95 transition-all duration-200"
        aria-label="Abrir conversa no WhatsApp da VLR Cabelos"
        title="Fale conosco pelo WhatsApp"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </aside>
  );
}
