import { catalogo } from "@/data/content";
import Badge from "../Badge";
import Reveal from "../Reveal";
import VizCatalogo from "../viz/VizCatalogo";

/* Seção 6 — profundidade de catálogo sem virar lista de features.

   Os quatro pontos deixaram de ser uma fileira solta embaixo da
   maquete e passaram a ser o rodapé de especificação DO cadastro —
   dentro do mesmo card, divididos por filete, como a ficha técnica de
   um produto. Continuam sendo quatro textos curtos, mas agora
   pertencem ao objeto que a seção está mostrando, e não repetem o
   formato de outras seções. */
export default function Catalogo() {
  return (
    <section id="catalogo" className="section section-alt">
      <div className="wrap">
        <Reveal className="max-w-2xl">
          <Badge>{catalogo.badge}</Badge>
          <h2 className="section-title mt-7 text-balance">{catalogo.title}</h2>
          <p className="section-sub mt-6">{catalogo.text}</p>
        </Reveal>

        <Reveal delay={0.12} className="mt-12 sm:mt-14">
          <VizCatalogo />
        </Reveal>
      </div>
    </section>
  );
}
