import { extensibilidade } from "@/data/content";
import Badge from "../Badge";
import Reveal from "../Reveal";
import VizEvento from "../viz/VizEvento";

/* Seção 8 — extensibilidade.

   Cabeçalho curto e um bloco: o evento saindo da plataforma. É o
   único bloco monoespaçado da página, e a seção deixou de ter
   qualquer lista de pares. */
export default function Extensibilidade() {
  return (
    <section id="extensibilidade" className="section section-alt">
      <div className="wrap">
        <Reveal className="max-w-2xl">
          <Badge>{extensibilidade.badge}</Badge>
          <h2 className="section-title mt-7 text-balance">
            {extensibilidade.title}
          </h2>
          <p className="section-sub mt-6">{extensibilidade.text}</p>
        </Reveal>

        <Reveal delay={0.12} className="mt-12 sm:mt-14">
          <VizEvento />
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-6 text-[14px] leading-relaxed text-text-muted">
            {extensibilidade.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
