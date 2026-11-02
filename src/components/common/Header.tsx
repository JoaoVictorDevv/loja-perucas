"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Menu, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/Icons";
import { useCart } from "@/context/CartContext";
import { CONFIRMED_INFO } from "@/data/confirmedInfo";
import { PLACEHOLDER_SETTINGS } from "@/data/placeholders";
import { generateGeneralWhatsAppLink } from "@/lib/whatsapp";
import { trackConversionEvent } from "@/lib/analytics";

export default function Header() {
  const { totalCount, openDrawer } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Início", href: "/" },
    { label: "Catálogo", href: "/catalogo" },
    { label: "Sobre", href: "/#sobre" },
    { label: "Diferenciais", href: "/#diferenciais" },
    { label: "Resultados", href: "/#galeria" },
    { label: "Avaliações", href: "/#avaliacoes" },
    { label: "Contato", href: "/#contato" },
  ];

  const waLink = generateGeneralWhatsAppLink(PLACEHOLDER_SETTINGS.whatsappNumber);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-subtle bg-surface-primary/95 backdrop-blur-md transition-all">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo / Marca */}
        <Link
          href="/"
          className="group flex flex-col focus:outline-none"
          aria-label="VLR Cabelos - Página Inicial"
        >
          <span className="font-serif text-2xl font-bold tracking-wider text-hair-900 group-hover:text-gold transition-colors sm:text-3xl">
            VLR CABELOS
          </span>
          <span className="text-[10px] uppercase tracking-[0.25em] text-hair-500">
            Cabelos Humanos & Mega Hair
          </span>
        </Link>

        {/* Navegação Desktop */}
        <nav
          className="hidden md:flex items-center space-x-8"
          aria-label="Navegação Principal"
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-hair-700 hover:text-gold transition-colors py-2 tracking-wide"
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
            className="hidden lg:inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-hair-800 hover:text-whatsapp transition-colors px-3 py-2 border border-border-subtle rounded-full hover:border-whatsapp"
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
            className="touch-target rounded-full p-2 text-hair-900 hover:bg-champagne-100 md:hidden"
            aria-label={mobileMenuOpen ? "Fechar menu móvel" : "Abrir menu móvel"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileMenuOpen && (
        <div className="border-b border-border-subtle bg-surface-primary px-4 py-6 md:hidden animate-fadeIn">
          <nav className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-hair-800 hover:text-gold py-2 border-b border-border-subtle/50"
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
