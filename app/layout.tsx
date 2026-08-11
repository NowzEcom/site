import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { brand } from "@/data/content";
import { empresa } from "@/data/empresa";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const metadata: Metadata = {
  /* sem metadataBase, toda URL relativa de OG/canonical vira relativa
     e os previews de compartilhamento quebram */
  metadataBase: new URL(empresa.site),
  title: `${brand.name} — ${brand.tagline}`,
  description:
    "Loja, estoque, marketing, atendimento e dados em tempo real — tudo em um só painel, feito para escalar junto com você.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={geist.variable}>
      <body className="dot-grid antialiased">
        {children}
        {/* véu embaçado fixo na base da viewport */}
        <div aria-hidden className="bottom-blur" />
      </body>
    </html>
  );
}
