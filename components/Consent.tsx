"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { analytics } from "@/data/analytics";

/* =========================================================
   CONSENTIMENTO — LGPD

   A regra que governa este arquivo: os scripts de medição NÃO são
   injetados enquanto não houver aceite. Banner que apenas avisa,
   com o rastreamento já rodando por trás, não cumpre a lei — o
   art. 8º da LGPD exige manifestação livre, informada e inequívoca,
   e o art. 8º §5º garante revogação a qualquer momento.

   Por isso:
   · "Recusar" tem o mesmo peso visual de "Aceitar". Enterrar a
     recusa num link cinza descaracteriza a escolha livre.
   · Nada é carregado antes da decisão — nem o gtm.js, nem o
     fbevents.js. O visitante que recusa não gera uma requisição
     sequer para Google ou Meta.
   · A decisão fica no localStorage com data, e pode ser trocada
     pelo link "Cookies" no rodapé.
   ========================================================= */

const CHAVE = "nowzecom.consentimento";

type Decisao = "aceito" | "recusado";

/* evento global para o link do rodapé reabrir o banner */
export const EVENTO_ABRIR = "nowzecom:abrir-consentimento";

function ler(): Decisao | null {
  try {
    const bruto = localStorage.getItem(CHAVE);
    if (!bruto) return null;
    const { decisao } = JSON.parse(bruto);
    return decisao === "aceito" || decisao === "recusado" ? decisao : null;
  } catch {
    return null;
  }
}

export default function Consent() {
  const [decisao, setDecisao] = useState<Decisao | null>(null);
  /* começa fechado e só aparece depois da hidratação: renderizar o
     banner no HTML estático faria ele piscar para quem já decidiu */
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const salva = ler();
    setDecisao(salva);
    if (!salva) setVisivel(true);

    const reabrir = () => setVisivel(true);
    window.addEventListener(EVENTO_ABRIR, reabrir);
    return () => window.removeEventListener(EVENTO_ABRIR, reabrir);
  }, []);

  function decidir(nova: Decisao) {
    try {
      localStorage.setItem(
        CHAVE,
        JSON.stringify({ decisao: nova, em: new Date().toISOString() }),
      );
    } catch {
      /* navegação privada com storage bloqueado: a decisão vale para
         esta sessão e o banner volta na próxima. Preferível a quebrar. */
    }
    setDecisao(nova);
    setVisivel(false);

    /* recusa depois de um aceite anterior: os scripts já carregados
       só somem de fato recarregando a página */
    if (nova === "recusado" && typeof window !== "undefined" && window.__medindo) {
      window.location.reload();
    }
  }

  const { gtmId, metaPixelId } = analytics;
  const podeMedir = decisao === "aceito";

  return (
    <>
      {podeMedir && gtmId && (
        <>
          <Script id="gtm" strategy="afterInteractive">
            {`window.__medindo=true;(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`}
          </Script>
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        </>
      )}

      {podeMedir && metaPixelId && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${metaPixelId}');
fbq('track', 'PageView');`}
        </Script>
      )}

      {visivel && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="consentimento-titulo"
          /* acima do bottom-blur (z-40) e do header (z-50) */
          className="fixed inset-x-0 bottom-0 z-[60] p-3 sm:p-4"
        >
          <div className="ghost-panel mx-auto max-w-[1120px] p-5 shadow-none sm:p-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
              <div>
                <p
                  id="consentimento-titulo"
                  className="text-[15px] font-semibold text-ink"
                >
                  Podemos usar cookies de medição?
                </p>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-text-muted">
                  Usamos Google Analytics e Meta Pixel para entender como as
                  pessoas chegam até aqui e melhorar o site. Nada é carregado
                  sem a sua autorização, e recusar não muda nada na sua
                  navegação.{" "}
                  <a
                    href="/politica-de-privacidade"
                    className="text-ink underline underline-offset-2 hover:opacity-70"
                  >
                    Política de Privacidade
                  </a>
                  .
                </p>
              </div>

              {/* mesma altura e mesmo peso: a recusa não pode ser o
                  caminho difícil */}
              <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => decidir("recusado")}
                  className="btn btn-md btn-ghost w-full sm:w-auto"
                >
                  Recusar
                </button>
                <button
                  type="button"
                  onClick={() => decidir("aceito")}
                  className="btn btn-md btn-primary w-full sm:w-auto"
                >
                  Aceitar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

declare global {
  interface Window {
    __medindo?: boolean;
  }
}
