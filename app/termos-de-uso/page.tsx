import type { Metadata } from "next";
import { brand, legal } from "@/data/content";
import LegalDoc from "@/components/LegalDoc";

export const metadata: Metadata = {
  alternates: { canonical: "/termos-de-uso" },
  title: `${legal.termos.title} — ${brand.name}`,
  description:
    "Condições de uso da plataforma Nowzecom: serviço, conta, pagamentos e responsabilidades.",
};

export default function TermosDeUsoPage() {
  return <LegalDoc doc={legal.termos} />;
}
