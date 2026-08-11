import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { brand } from "@/data/content";
import { empresa } from "@/data/empresa";
import Analytics from "@/components/Analytics";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const descricao =
  "Loja, estoque, marketing, atendimento e dados em tempo real — tudo em um só painel, feito para escalar junto com você.";

export const metadata: Metadata = {
  /* sem metadataBase, toda URL relativa de OG/canonical vira relativa
     e os previews de compartilhamento quebram */
  metadataBase: new URL(empresa.site),
  title: {
    default: `${brand.name} — ${brand.tagline}`,
    /* subpáginas já trazem o sufixo no próprio title, então o template
       fica reservado para páginas futuras que não tragam */
    template: `%s — ${brand.name}`,
  },
  description: descricao,
  applicationName: brand.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: empresa.site,
    siteName: brand.name,
    title: `${brand.name} — ${brand.tagline}`,
    description: descricao,
  },
  twitter: {
    card: "summary_large_image",
    title: `${brand.name} — ${brand.tagline}`,
    description: descricao,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

/* Dados estruturados: alimentados por empresa.ts, não por copy de
   marketing. É o que permite ao Google associar o site à pessoa
   jurídica, ao CNPJ e ao canal de atendimento. */
function dadosEstruturados() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brand.name,
    legalName: empresa.razaoSocial,
    taxID: empresa.cnpj,
    url: empresa.site,
    logo: `${empresa.site}/brand/nowzecom-icon.svg`,
    description: descricao,
    address: {
      "@type": "PostalAddress",
      streetAddress: empresa.endereco.logradouro,
      addressLocality: `${empresa.endereco.bairro}, ${empresa.endereco.cidade}`,
      addressRegion: empresa.endereco.uf,
      postalCode: empresa.endereco.cep,
      addressCountry: "BR",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: `+${empresa.whatsapp.numero}`,
      email: empresa.emailGeral,
      areaServed: "BR",
      availableLanguage: "Portuguese",
    },
    ...(empresa.social.ativo && {
      sameAs: empresa.social.perfis.map((p) => p.href),
    }),
  };
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={geist.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(dadosEstruturados()),
          }}
        />
      </head>
      <body className="dot-grid antialiased">
        <Analytics />
        {children}
        {/* véu embaçado fixo na base da viewport */}
        <div aria-hidden className="bottom-blur" />
      </body>
    </html>
  );
}
