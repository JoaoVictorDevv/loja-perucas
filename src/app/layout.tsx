import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import WhatsAppFloatingButton from "@/components/common/WhatsAppFloatingButton";
import CartDrawer from "@/components/cart/CartDrawer";
import TrackingPixels from "@/components/analytics/TrackingPixels";
import { CartProvider } from "@/context/CartContext";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "VLR Cabelos | Cabelos 100% Humanos e Mega Hair",
  description:
    "Especializada em cabelos 100% humanos e mega hair. Mais de 10 anos de experiência, atacado e varejo com envio para todo o Brasil. Monte seu carrinho e solicite orçamento pelo WhatsApp.",
  openGraph: {
    title: "VLR Cabelos | Cabelos 100% Humanos e Mega Hair",
    description:
      "Descubra a beleza e a qualidade dos nossos cabelos humanos selecionados. Atacado e varejo com envio para todo o Brasil.",
    url: "https://vlrcabelos.com.br",
    siteName: "VLR Cabelos",
    locale: "pt_BR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="font-sans bg-surface-primary text-hair-900 min-h-screen flex flex-col selection:bg-gold-light selection:text-hair-900">
        <TrackingPixels />
        <CartProvider>
          <Header />
          <CartDrawer />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFloatingButton />
        </CartProvider>
      </body>
    </html>
  );
}
