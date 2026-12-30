"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { chegadas, mapa, pedidosNoMapa } from "@/data/chegadas";
import css from "./PedidosNoMapa.module.css";

/* quadro do mapa: 760 × 740, com longitude e latitude na mesma escala */
const LARGURA = 760;
const ALTURA = 740;
const x = (lon: number) => Math.round((lon + 74.5) * 18.5);
const y = (lat: number) => Math.round((6 - lat) * 18.5);

const RITMO = 1700; // um pedido novo a cada 1,7 s
const NO_MAPA = 3; // cada pedido fica por três ritmos; --vida no CSS acompanha

/* Seção 2 — a loja vendendo.
   Só o mapa e os pedidos pingando em laço, sem total nem contador.
   O laço roda apenas com o mapa na tela e não começa para quem pede
   movimento reduzido: nesse caso ficam três pedidos parados. */
export default function PedidosNoMapa() {
  const [ultimo, setUltimo] = useState(NO_MAPA - 1);
  const [rodando, setRodando] = useState(false);
  const area = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const alvo = area.current;
    if (!alvo || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const olho = new IntersectionObserver(([e]) => setRodando(e.isIntersecting), {
      threshold: 0.2,
    });
    olho.observe(alvo);
    return () => olho.disconnect();
  }, []);

  useEffect(() => {
    if (!rodando) return;
    const relogio = setInterval(() => setUltimo((n) => n + 1), RITMO);
    return () => clearInterval(relogio);
  }, [rodando]);

  const pedidos = Array.from({ length: NO_MAPA }, (_, i) => {
    const id = ultimo - NO_MAPA + 1 + i;
    /* os três primeiros já entram com idades diferentes */
    const atraso = id < NO_MAPA ? -(NO_MAPA - 1 - id) * RITMO : 0;
    /* no celular só cabem dois: o mais antigo some, com bolinha e tudo */
    return { ...chegadas[id % chegadas.length], id, atraso, saindo: i === 0 };
  });

  return (
    <section id="vendas" className={`section-alt ${css.secao}`}>
      <div className={css.wrap}>
        <h2>
          {pedidosNoMapa.titleLine1}
          <br />
          {pedidosNoMapa.titleLine2}
        </h2>
        <p className={css.texto}>{pedidosNoMapa.text}</p>

        {/* ilustração: o texto acima já diz o que ela mostra */}
        <div ref={area} aria-hidden="true" className={`${css.mapa} ${rodando ? "" : css.parado}`}>
          <svg viewBox={`0 0 ${LARGURA} ${ALTURA}`}>
            <path className={css.pontos} d={mapa} />
            {pedidos.map((p) => (
              <g
                key={p.id}
                className={p.saindo ? css.saindo : undefined}
                transform={`translate(${x(p.lon)} ${y(p.lat)})`}
              >
                <circle className={css.anel} r="54" />
                <circle className={`${css.anel} ${css.anel2}`} r="54" />
                <circle className={css.bolinha} r="11" />
              </g>
            ))}
          </svg>

          {pedidos.map((p) => (
            <div
              key={p.id}
              className={`${css.cartao} ${p.lon > -47 ? css.leste : ""} ${p.saindo ? css.saindo : ""}`}
              style={
                {
                  "--x": `${(x(p.lon) / LARGURA) * 100}%`,
                  "--y": `${(y(p.lat) / ALTURA) * 100}%`,
                  animationDelay: `${p.atraso}ms`,
                } as CSSProperties
              }
            >
              <Image src={p.foto} alt="" width={506} height={506} unoptimized />
              <p>
                <b>{p.cidade}</b>
                {pedidosNoMapa.novo}, R$ {p.valor}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
