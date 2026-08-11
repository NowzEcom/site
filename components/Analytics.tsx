import Script from "next/script";

/* =========================================================
   GOOGLE TAG MANAGER

   Inerte por padrão: sem NEXT_PUBLIC_GTM_ID definido, nada é
   injetado e nenhuma requisição sai. Isso mantém o build limpo
   enquanto o contêiner não existe, e liga a medição sem tocar em
   código no dia em que existir.

   O GTM foi escolhido em vez do gtag direto porque é o que o
   próprio produto já oferece aos lojistas — e porque permite
   adicionar Meta Pixel e afins sem novo deploy.
   ========================================================= */

export default function Analytics() {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  if (!gtmId) return null;

  return (
    <>
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`}
      </Script>

      {/* fallback para quem navega sem JavaScript */}
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        />
      </noscript>
    </>
  );
}
