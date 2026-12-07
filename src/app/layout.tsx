import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import WhatsAppFloatingButton from "@/components/common/WhatsAppFloatingButton";
import MobileActionBar from "@/components/common/MobileActionBar";
import CartDrawer from "@/components/cart/CartDrawer";
import TrackingPixels from "@/components/analytics/TrackingPixels";
import { CartProvider } from "@/context/CartContext";

const display = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FAF7F2",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://vlrcabelos.com.br"),
  title: "VLR Cabelos | Cabelo humano do Sul para você e para o seu salão",
  description:
    "Cabelo 100% humano do Sul, sem misturas. Mais de 10 anos de experiência, atendimento no varejo e no atacado, com envio para todo o Brasil.",
  openGraph: {
    title: "VLR Cabelos | Cabelo humano do Sul",
    description:
      "Cabelo 100% humano do Sul, sem misturas. Varejo e atacado, com envio para todo o Brasil.",
    images: [
      {
        url: "/images/val-cherri/hero-cabelos-do-sul-v3.png",
        width: 1672,
        height: 941,
        alt: "Cabelos humanos do Sul da VLR Cabelos",
      },
    ],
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
    <html lang="pt-BR" className={`${display.variable} ${inter.variable}`}>
      <body className="font-sans bg-surface-primary text-hair-900 min-h-screen flex flex-col selection:bg-gold-light selection:text-hair-900">
        <a
          href="#conteudo-principal"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-hair-900 px-5 py-3 text-sm font-medium text-white shadow-lg transition-transform focus:translate-y-0"
        >
          Pular para o conteúdo
        </a>
        <TrackingPixels />
        <CartProvider>
          <Header />
          <CartDrawer />
          <main id="conteudo-principal" className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppFloatingButton />
          <MobileActionBar />
        </CartProvider>
      </body>
    </html>
  );
}
