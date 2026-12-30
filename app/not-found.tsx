import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { empresa } from "@/data/empresa";

export const metadata: Metadata = {
  title: "Página não encontrada — Nowzecom",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="section section-topo flex min-h-[70vh] items-center">
        <div className="wrap text-center">
          <p className="badge mx-auto">Erro 404</p>
          <h1 className="section-title mt-6">
            Esta página não <span className="accent-underline">existe</span>.
          </h1>
          <p className="section-sub mx-auto mt-4 max-w-[46ch]">
            O endereço pode ter mudado, ou o link que te trouxe até aqui está
            quebrado. Nada se perdeu — é só voltar.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="/" className="btn btn-lg btn-primary">
              <ArrowLeft size={17} strokeWidth={1.75} />
              Voltar para o início
            </a>
            <a
              href={empresa.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-lg btn-ghost"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
