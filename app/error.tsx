"use client";

import { useEffect } from "react";
import { RotateCcw } from "lucide-react";
import { empresa } from "@/data/empresa";

/* Fronteira de erro do App Router. Precisa ser client component e
   não pode usar Header/Footer com segurança — se a falha veio de um
   deles, renderizá-los aqui derruba a própria tela de erro. Por isso
   esta página é autossuficiente e escrita em markup direto. */

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    /* o digest é o que liga esta tela à stack real no log do servidor */
    console.error("[erro]", error.digest ?? "", error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="text-center">
        <p className="badge mx-auto">Erro inesperado</p>
        <h1 className="section-title mt-6">Algo saiu do lugar aqui.</h1>
        <p className="section-sub mx-auto mt-4 max-w-[46ch]">
          A falha foi registrada e nosso time vai olhar. Tente de novo — se
          continuar, fale com a gente no WhatsApp que resolvemos na conversa.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button type="button" onClick={reset} className="btn btn-lg btn-primary">
            <RotateCcw size={17} strokeWidth={1.75} />
            Tentar de novo
          </button>
          <a
            href={empresa.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-lg btn-ghost"
          >
            Falar no WhatsApp
          </a>
        </div>

        {error.digest && (
          <p className="mt-8 text-xs text-faint">
            Código da ocorrência: {error.digest}
          </p>
        )}
      </div>
    </main>
  );
}
