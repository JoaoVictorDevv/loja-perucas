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
  metadataBase: new URL("https://vlrcabelos.com.br"),
  title: "VLR Cabelos | Cabelos Humanos do Sul e Mega Hair",
  description:
    "Especializada exclusivamente em cabelos humanos do Sul e mega hair. Mais de 10 anos de experiência, atacado e varejo com envio para todo o Brasil.",
  openGraph: {
    title: "VLR Cabelos | Cabelos Humanos do Sul e Mega Hair",
    description:
      "Cabelos humanos do Sul selecionados, no atacado e varejo, com envio para todo o Brasil.",
    images: [
      {
        url: "/images/val-cherri/estoque-instagram-v2.png",
        width: 1103,
        height: 250,
        alt: "Estoque de cabelos humanos do Sul da VLR Cabelos",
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
    <html lang="pt-BR" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="font-sans bg-surface-primary text-hair-900 min-h-screen flex flex-col selection:bg-gold-light selection:text-hair-900">
        <a
          href="#conteudo-principal"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-md bg-hair-900 px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform focus:translate-y-0"
        >
          Pular para o conteúdo
        </a>
        <TrackingPixels />
        <CartProvider>
          <Header />
          <CartDrawer />
          <main id="conteudo-principal" className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFloatingButton />
        </CartProvider>
      </body>
    </html>
  );
}
