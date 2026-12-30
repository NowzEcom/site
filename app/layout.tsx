import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { brand } from "@/data/content";
import { empresa } from "@/data/empresa";
import Consent from "@/components/Consent";

const geist = localFont({
  src: "../fonts/geist.woff2",
  weight: "100 900",
  variable: "--font-geist",
});

const descricao =
  "Centralize loja, catálogo, pedidos, clientes e canais em uma plataforma de e-commerce preparada para acompanhar o crescimento da sua operação.";

export const metadata: Metadata = {
  /* sem metadataBase, toda URL relativa de OG/canonical vira relativa
     e os previews de compartilhamento quebram */
  metadataBase: new URL(empresa.site),
  title: {
    /* o title é a primeira frase de posicionamento que o mercado lê:
       categoria (plataforma de e-commerce) e para quem ela é */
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
    /* Sem streetAddress, CEP nem bairro: o endereço é residencial e
       nos dados estruturados o Google pode exibi-lo no perfil da
       empresa. Cidade e UF bastam para o SEO local e não expõem a
       casa de ninguém. O endereço completo segue nos documentos
       legais, onde identifica a parte contratante — e já é público
       na consulta de CNPJ da Receita Federal. */
    address: {
      "@type": "PostalAddress",
      addressLocality: empresa.endereco.cidade,
      addressRegion: empresa.endereco.uf,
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
        {/* injeta GTM e Pixel só depois do aceite */}
        <Consent />
        {children}
        {/* véu embaçado fixo na base da viewport */}
        <div aria-hidden className="bottom-blur" />
      </body>
    </html>
  );
}
