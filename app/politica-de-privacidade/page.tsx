import type { Metadata } from "next";
import { brand, legal } from "@/data/content";
import LegalDoc from "@/components/LegalDoc";

export const metadata: Metadata = {
  title: `${legal.privacidade.title} — ${brand.name}`,
  description:
    "Como a Nowzecom coleta, usa e protege os seus dados pessoais, em conformidade com a LGPD.",
};

export default function PoliticaDePrivacidadePage() {
  return <LegalDoc doc={legal.privacidade} />;
}
