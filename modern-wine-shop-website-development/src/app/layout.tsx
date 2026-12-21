import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Adega do Teu Pai | Vinhos, Queijos e Frios em Nova Iguaçu",
  description:
    "O lugar onde o nome é zoeira, mas o vinho é sério. Vinhos selecionados, queijos artesanais, defumados e petiscos em Nova Iguaçu. Peça pelo WhatsApp.",
  keywords: [
    "adega",
    "vinhos",
    "queijos",
    "frios",
    "Nova Iguaçu",
    "Adega do Teu Pai",
    "espumantes",
    "vinho do Porto",
  ],
  openGraph: {
    title: "Adega do Teu Pai",
    description:
      "Vinhos, queijos e frios selecionados a dedo em Nova Iguaçu. Peça pelo WhatsApp!",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="min-h-screen bg-cream text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
