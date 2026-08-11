import { ImageResponse } from "next/og";
import { brand, hero } from "@/data/content";

/* =========================================================
   IMAGEM DE COMPARTILHAMENTO

   Gerada a partir de data/content.ts, não desenhada à mão. Isso é
   deliberado: quando a copy do hero for reescrita, o preview que
   aparece no WhatsApp e no Instagram se atualiza sozinho no próximo
   build. Um PNG estático com a tagline pintada dentro viraria mentira
   na primeira troca de texto.

   Vale para todas as rotas — o Next usa esta imagem como padrão de
   qualquer página que não declare a sua própria.
   ========================================================= */

export const alt = `${brand.name} — ${brand.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* cores do design system, literais porque o ImageResponse não lê CSS */
const BG = "#faf6f2";
const INK = "#14110f";
const ACCENT = "#ff6b2c";
const MUTED = "#5a5450";
const BORDER = "#e8e0d8";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: BG,
          padding: "72px 80px",
        }}
      >
        {/* marca */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 512 512">
            <rect width="512" height="512" rx="138" fill={INK} />
            <circle cx="133" cy="143" r="20" fill={ACCENT} />
            <circle cx="200" cy="143" r="20" fill={BG} opacity="0.32" />
            <circle cx="266" cy="143" r="20" fill={BG} opacity="0.32" />
            <path d="M72 205 H440" stroke={BG} strokeWidth="15" opacity="0.18" />
            <path
              d="M174 266 H338 L174 379 H338"
              stroke={BG}
              strokeWidth="46"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
          <span
            style={{
              fontSize: 44,
              fontWeight: 700,
              color: INK,
              letterSpacing: "-0.03em",
            }}
          >
            {brand.name}
          </span>
        </div>

        {/* a promessa, direto do hero */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 66,
              fontWeight: 700,
              color: INK,
              letterSpacing: "-0.035em",
              lineHeight: 1.08,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>{hero.titleLine1}</span>
            <span>{hero.titleLine2}</span>
          </div>

          {/* o traço laranja: acento, nunca cor de texto no claro */}
          <div
            style={{
              width: 132,
              height: 8,
              backgroundColor: ACCENT,
              marginTop: 34,
              borderRadius: 4,
            }}
          />
        </div>

        {/* rodapé */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: `2px solid ${BORDER}`,
            paddingTop: 26,
            fontSize: 24,
            lineHeight: 1.4,
            color: MUTED,
          }}
        >
          {/* largura travada: a subtitle é longa e sem limite ela
              empurra o layout para fora dos 1200px */}
          <span style={{ maxWidth: 900 }}>{hero.subtitle}</span>
        </div>
      </div>
    ),
    size,
  );
}
