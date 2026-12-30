"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { cores, lojas, textos } from "@/data/montador";
import css from "./FilaDeLojas.module.css";

const classeEstilo = ["", css.classica, css.marcante];

/* Primeira dobra no celular: aparelhos passando em laço, uma loja em cada.
   Só anda com a fila na tela e fica parada com movimento reduzido. */
export default function FilaDeLojas() {
  const [passo, setPasso] = useState(0);
  const fila = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const alvo = fila.current;
    if (!alvo) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let relogio: ReturnType<typeof setInterval>;
    const visivel = new IntersectionObserver(([entrada]) => {
      clearInterval(relogio);
      if (!entrada.isIntersecting) return;
      relogio = setInterval(() => setPasso((p) => (p + 1) % lojas.length), 2300);
    });
    visivel.observe(alvo);
    return () => {
      visivel.disconnect();
      clearInterval(relogio);
    };
  }, []);

  return (
    <div ref={fila} role="img" aria-label={textos.fila} className={css.fila}>
      {lojas.map((loja, i) => {
        const cor = cores[loja.cor];
        const marca = {
          "--marca": cor.cor,
          "--marca-sobre": cor.sobre,
          "--marca-texto": cor.noBranco,
        } as CSSProperties;
        return (
          <div
            key={loja.nome}
            /* 0 é o do centro, 1 o da direita e o último o da esquerda */
            data-lugar={(i - passo + lojas.length) % lojas.length}
            className={`${css.aparelho} ${classeEstilo[loja.estilo]}`}
            style={marca}
          >
            <div className={css.tela}>
              <div className={css.anuncio}>
                <div>
                  {Array.from({ length: 6 }, (_, k) => (
                    <span key={k}>{loja.anuncio}</span>
                  ))}
                </div>
              </div>
              <strong className={css.logo}>{loja.nome}</strong>
              {/* a primeira foto é a mesma que o Hero já carrega com prioridade */}
              <Image src={loja.foto} alt="" width={506} height={506} priority={i === 0} unoptimized />
              <div className={css.banner}>
                <p>{loja.frase}</p>
                <span>Ver coleção</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
