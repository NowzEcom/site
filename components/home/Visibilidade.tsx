import { visibilidade } from "@/data/content";
import Badge from "../Badge";
import Reveal from "../Reveal";
import VizGestao from "../viz/VizGestao";

/* Seção 9 — gestão e visibilidade.

   Cabeçalho e, abaixo, um mapa de largura total: o que acontece na
   operação de um lado, onde a equipe enxerga do outro. Substituiu uma
   lista de quatro recursos ao lado de uma maquete — mesmo formato que
   já aparecia em outras seis seções da página. */
export default function Visibilidade() {
  return (
    <section id="gestao" className="section">
      <div className="wrap">
        <Reveal className="max-w-2xl">
          <Badge>{visibilidade.badge}</Badge>
          <h2 className="section-title mt-7 text-balance">
            {visibilidade.title}
          </h2>
          <p className="section-sub mt-6">{visibilidade.text}</p>
        </Reveal>

        <Reveal delay={0.12} className="mt-12 sm:mt-14">
          <VizGestao />
        </Reveal>
      </div>
    </section>
  );
}
