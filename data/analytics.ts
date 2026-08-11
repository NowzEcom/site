/* =========================================================
   IDENTIFICADORES DE MEDIÇÃO

   Ficam versionados de propósito. ID de contêiner do GTM e ID de
   Pixel da Meta são públicos — qualquer visitante lê os dois no
   código-fonte da página. Tratá-los como segredo só criaria a
   necessidade de build args no Dockerfile, sem ganho nenhum.

   As variáveis de ambiente continuam tendo prioridade, para o caso
   de um dia existir um ambiente de homologação com contêiner
   separado. Deixar em branco desliga a medição.
   ========================================================= */

export const analytics = {
  /* Google Tag Manager — tagmanager.google.com */
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "GTM-PTLWQ4FG",

  /* Meta Pixel — business.facebook.com/events_manager */
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "1997560274225612",
} as const;
