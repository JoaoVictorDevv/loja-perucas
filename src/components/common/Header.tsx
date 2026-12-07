"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X, ArrowRight } from "lucide-react";
import { WhatsAppIcon, InstagramIcon } from "@/components/common/Icons";
import { useCart } from "@/context/CartContext";
import { PLACEHOLDER_SETTINGS } from "@/data/placeholders";
import { CONFIRMED_INFO } from "@/data/confirmedInfo";
import { WHATSAPP_MESSAGES } from "@/data/audiences";
import { SEASONAL_CAMPAIGN, isSeasonalCampaignActive } from "@/data/seasonalCampaign";
import { generateGeneralWhatsAppLink } from "@/lib/whatsapp";
import { trackConversionEvent } from "@/lib/analytics";

const NAV_LINKS = [
  { label: "Para você", href: "/varejo" },
  { label: "Atacado", href: "/atacado" },
  { label: "Catálogo", href: "/catalogo" },
  { label: "Sobre a Val", href: "/#sobre" },
];

export default function Header() {
  const { totalCount, openDrawer } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const festive = isSeasonalCampaignActive();
  const waLink = generateGeneralWhatsAppLink(
    PLACEHOLDER_SETTINGS.whatsappNumber,
    WHATSAPP_MESSAGES.general
  );

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Trava a rolagem da página enquanto o menu do celular está aberto
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) => href !== "/#sobre" && pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Faixa de anúncio: campanha de festas no varejo ou aviso de envio */}
      {festive ? (
        <Link
          href="/varejo"
          className="festive-bg block px-4 py-2.5 text-center text-[13px] text-champagne-100 transition-colors hover:text-white"
        >
          <span className="inline-flex items-center gap-1.5">
            {SEASONAL_CAMPAIGN.announcement}
            <ArrowRight className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
          </span>
        </Link>
      ) : (
        <div className="bg-hair-900 px-4 py-2.5 text-center text-[13px] text-champagne-100">
          {CONFIRMED_INFO.shippingNotice} · Varejo e atacado
        </div>
      )}

      <div className="border-b border-border-subtle bg-surface-primary/90 backdrop-blur-md">
        <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-[72px]">
          <Link href="/" className="flex flex-col leading-none" aria-label="VLR Cabelos — página inicial">
            <span className="font-serif text-[26px] tracking-[0.04em] text-hair-900">VLR Cabelos</span>
            <span className="mt-0.5 hidden text-[11px] text-hair-500 sm:block">Cabelo humano do Sul</span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegação principal">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`text-[15px] transition-colors ${
                  isActive(link.href) ? "text-hair-900" : "text-hair-600 hover:text-hair-900"
                }`}
              >
                <span className={isActive(link.href) ? "border-b border-hair-900 pb-1" : ""}>{link.label}</span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversionEvent("Contact", { location: "Header_Desktop", cta: "Falar com a Val" })}
              className="btn-outline hidden min-h-[40px] px-4 text-sm xl:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
              Falar com a Val
            </a>

            <button
              onClick={openDrawer}
              className="touch-target relative rounded-full text-hair-900 transition-colors hover:bg-champagne-100"
              aria-label={`Abrir pedido com ${totalCount} ${totalCount === 1 ? "item" : "itens"}`}
            >
              <ShoppingBag className="h-[22px] w-[22px]" strokeWidth={1.6} />
              {totalCount > 0 && (
                <span className="absolute right-1 top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-hair-900 px-1 text-[11px] font-medium text-white">
                  {totalCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMenuOpen((open) => !open)}
              className="touch-target rounded-full text-hair-900 transition-colors hover:bg-champagne-100 lg:hidden"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
              aria-controls="menu-celular"
            >
              {menuOpen ? <X className="h-6 w-6" strokeWidth={1.6} /> : <Menu className="h-6 w-6" strokeWidth={1.6} />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu do celular: tela cheia, links grandes e as duas jornadas em destaque */}
      {menuOpen && (
        <div
          id="menu-celular"
          className="fixed inset-x-0 bottom-0 top-[104px] z-40 overflow-y-auto bg-surface-primary lg:hidden"
        >
          <nav className="container-page flex flex-col py-6" aria-label="Navegação do celular">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between border-b border-border-subtle py-4 font-serif text-[28px] text-hair-900"
              >
                {link.label}
                <ArrowRight className="h-5 w-5 text-hair-400" strokeWidth={1.6} />
              </Link>
            ))}

            <div className="mt-8 space-y-3">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackConversionEvent("Contact", { location: "Header_Mobile_Menu", cta: "Falar com a Val" });
                  setMenuOpen(false);
                }}
                className="btn-whatsapp w-full"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Falar com a Val no WhatsApp
              </a>
              <a
                href={CONFIRMED_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline w-full"
              >
                <InstagramIcon className="h-5 w-5" />
                Ver o estoque no Instagram
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
