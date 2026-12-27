import type { Metadata } from "next";
import { Prata, Albert_Sans } from "next/font/google";
import "./globals.css";

const prata = Prata({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-display",
  display: "swap",
});

const albertSans = Albert_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Coslam Cosmetics — Lissage Cystéine Novaliss & Soins Capillaires à Oran",
  description:
    "Solutions capillaires formulées à Oran pour salons professionnels et particuliers. Protocole lissage Novaliss Cysteine (0% Formol, 0% Acide glyoxylique) et gamme réparatrice Coco-Rice 0% Sulfate. Livraison 58 wilayas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${prata.variable} ${albertSans.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-bg text-ink selection:bg-plum selection:text-white">
        {children}
      </body>
    </html>
  );
}
