"use client";

import { EVENTO_ABRIR } from "./Consent";

/* Reabre o banner de consentimento. Existe porque o art. 8º §5º da
   LGPD garante revogação a qualquer momento — quem aceitou precisa
   conseguir voltar atrás sem procurar. Fica na coluna Legal do
   rodapé, ao lado dos outros documentos.

   Componente separado só para não transformar o Footer inteiro em
   client component por causa de um onClick. */

export default function ConsentLink() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(EVENTO_ABRIR))}
      className="text-left text-sm text-white/55 transition-colors hover:text-white"
    >
      Preferências de cookies
    </button>
  );
}
