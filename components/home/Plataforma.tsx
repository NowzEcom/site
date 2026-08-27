import { plataforma } from "@/data/content";
import Badge from "../Badge";
import Reveal from "../Reveal";
import VizPlataforma from "../viz/VizPlataforma";

/* Seção 3 — a plataforma como infraestrutura.
   Cabeçalho centrado e, abaixo, o diagrama de largura total. É o
   único bloco escuro desta metade da página; o peso dele marca que
   aqui está o centro do argumento. */
export default function Plataforma() {
  return (
    <section id="plataforma" className="section">
      <div className="wrap">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge>{plataforma.badge}</Badge>
          <h2 className="section-title mt-7 text-balance">
            {plataforma.title}
          </h2>
          <p className="section-sub mt-6">{plataforma.text}</p>
        </Reveal>

        <Reveal delay={0.12} className="mt-12 sm:mt-16">
          <VizPlataforma />
        </Reveal>
      </div>
    </section>
  );
}
