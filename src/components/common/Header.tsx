"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X, Truck } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/Icons";
import { useCart } from "@/context/CartContext";
import { PLACEHOLDER_SETTINGS } from "@/data/placeholders";
import { generateGeneralWhatsAppLink } from "@/lib/whatsapp";
import { trackConversionEvent } from "@/lib/analytics";

export default function Header() {
  const { totalCount, openDrawer } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { label: "Início", href: "/" },
    { label: "Catálogo", href: "/catalogo" },
    { label: "Sobre", href: "/#sobre" },
    { label: "Resultados", href: "/#galeria" },
    { label: "Contato", href: "/#contato" },
  ];

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const waLink = generateGeneralWhatsAppLink(PLACEHOLDER_SETTINGS.whatsappNumber);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-subtle bg-surface-primary/95 backdrop-blur-md">
      <div className="bg-hair-900 px-4 py-2 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-100 sm:text-xs">
        <span className="inline-flex items-center gap-2">
          <Truck className="h-3.5 w-3.5 text-gold-light" />
          Envio para todo o Brasil · Atacado e varejo
        </span>
      </div>
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo / Marca */}
        <Link
          href="/"
          className="group flex flex-col focus:outline-none"
          aria-label="VLR Cabelos - Página Inicial"
        >
          <span className="whitespace-nowrap font-serif text-2xl font-bold leading-none tracking-[0.12em] text-hair-900 transition-colors group-hover:text-gold">
            VLR CABELOS
          </span>
          <span className="mt-1 hidden text-[9px] uppercase tracking-[0.22em] text-hair-500 sm:block">
            Cabelos do Sul & mega hair
          </span>
        </Link>

        {/* Navegação Desktop */}
        <nav
          className="hidden items-center gap-6 lg:flex"
          aria-label="Navegação Principal"
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`relative py-2 text-sm font-medium tracking-wide transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform ${
                pathname === link.href
                  ? "text-hair-900 after:scale-x-100"
                  : "text-hair-700 after:scale-x-0 hover:text-gold hover:after:scale-x-100"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Ações: WhatsApp Rápido + Botão de Carrinho + Hamburguer Mobile */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          {/* Link direto WhatsApp no Header (Desktop) */}
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackConversionEvent("Contact", {
                location: "Header_Desktop",
                cta: "Falar com Consultora",
              });
            }}
            className="hidden xl:inline-flex items-center gap-2 rounded-full border border-border-strong/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-hair-800 transition-colors hover:border-whatsapp hover:text-whatsapp"
          >
            <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
            <span>Falar com Consultora</span>
          </a>

          {/* Botão de Carrinho com Contador Reativo */}
          <button
            onClick={openDrawer}
            className="touch-target relative rounded-full p-2.5 text-hair-900 hover:bg-champagne-100 hover:text-gold transition-colors"
            aria-label={`Abrir carrinho com ${totalCount} itens`}
          >
            <ShoppingBag className="h-5 w-5" />
            {totalCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[11px] font-bold text-white shadow-sm animate-pulse-slow">
                {totalCount}
              </span>
            )}
          </button>

          {/* Botão Hambúrguer Mobile */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="touch-target rounded-full p-2 text-hair-900 hover:bg-champagne-100 lg:hidden"
            aria-label={mobileMenuOpen ? "Fechar menu móvel" : "Abrir menu móvel"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileMenuOpen && (
        <div className="border-b border-border-subtle bg-surface-primary px-4 py-5 shadow-lg lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col" aria-label="Navegação móvel">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-border-subtle/70 py-3 text-base font-medium text-hair-800 hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackConversionEvent("Contact", {
                    location: "Header_Mobile_Menu",
                    cta: "Fale conosco pelo WhatsApp",
                  });
                  setMobileMenuOpen(false);
                }}
                className="touch-target w-full flex items-center justify-center gap-2 rounded-sm bg-whatsapp px-4 py-3 text-sm font-semibold text-white shadow-sm"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Fale conosco pelo WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
