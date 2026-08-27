import { ArrowRight } from "lucide-react";
import { visibilidade } from "@/data/content";

/* Gestão — um mapa, não uma lista de recursos.

   Cada linha liga uma coisa que acontece na operação ao lugar onde a
   equipe enxerga aquilo. A seta é o conteúdo: sem ela, seriam oito
   frases soltas; com ela, é uma afirmação sobre a plataforma.

   O sinal visual da direita muda por linha e nunca traz número — a
   mesma regra das outras ilustrações da página. */

function Sinal({ tipo }: { tipo: string }) {
  if (tipo === "kpi") {
    return (
      <span aria-hidden className="flex items-center gap-1.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`h-6 w-10 rounded-control border border-border ${
              i === 0 ? "bg-accent/15" : "bg-border/40"
            }`}
          />
        ))}
      </span>
    );
  }
  if (tipo === "barras") {
    return (
      <span aria-hidden className="flex h-6 w-24 items-end gap-1">
        {[38, 52, 44, 66, 58, 74, 62].map((h, i, arr) => (
          <span
            key={i}
            className={`flex-1 rounded-t-sm ${
              i === arr.length - 1 ? "bg-accent" : "bg-border"
            }`}
            style={{ height: `${h}%` }}
          />
        ))}
      </span>
    );
  }
  if (tipo === "medicao") {
    /* o pulso de um evento sendo disparado */
    return (
      <span aria-hidden className="flex items-center gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full ${
              i === 3 ? "w-6 bg-accent" : "w-6 bg-border"
            }`}
          />
        ))}
      </span>
    );
  }
  return (
    <span aria-hidden className="flex flex-col items-end gap-1.5">
      {[24, 32, 18].map((w, i) => (
        <span
          key={i}
          className={`block h-1.5 rounded-full ${
            i === 0 ? "bg-accent" : "bg-border"
          }`}
          style={{ width: `${w * 2}px` }}
        />
      ))}
    </span>
  );
}

export default function VizGestao() {
  return (
    <div className="card-lux overflow-hidden">
      {/* cabeçalho das duas colunas: é ele que declara a relação */}
      <div className="hidden items-center gap-6 border-b border-border px-6 py-3.5 sm:grid sm:grid-cols-[1fr_auto_1.25fr]">
        <p className="text-[12px] font-medium uppercase tracking-widest text-faint">
          {visibilidade.colunas.evento}
        </p>
        <span aria-hidden className="w-4" />
        <p className="text-[12px] font-medium uppercase tracking-widest text-faint">
          {visibilidade.colunas.onde}
        </p>
      </div>

      <ul className="divide-y divide-border">
        {visibilidade.linhas.map((linha) => (
          <li
            key={linha.evento}
            className="grid grid-cols-1 gap-3 px-6 py-5 sm:grid-cols-[1fr_auto_1.25fr] sm:items-center sm:gap-6"
          >
            <p className="text-[15px] font-medium text-ink">{linha.evento}</p>

            {/* a seta gira 90° no mobile: ali as colunas viram linhas e
                uma seta apontando para a direita mentiria sobre a
                direção da leitura */}
            <ArrowRight
              size={16}
              strokeWidth={1.75}
              aria-hidden
              className="rotate-90 text-faint sm:rotate-0"
            />

            <div className="flex items-center justify-between gap-4">
              <p className="max-w-[46ch] text-[15px] leading-relaxed text-text-muted">
                {linha.onde}
              </p>
              <span className="hidden shrink-0 lg:block">
                <Sinal tipo={linha.viz} />
              </span>
            </div>
          </li>
        ))}
      </ul>

      <p className="border-t border-border px-6 py-4 text-[13px] leading-relaxed text-text-muted">
        {visibilidade.demoNote}
      </p>
    </div>
  );
}
