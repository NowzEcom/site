"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import localFont from "next/font/local";
import { hero } from "@/data/content";
import {
  cores,
  demonstracao,
  estilos,
  inicial,
  lojas,
  ramos,
  textos,
} from "@/data/montador";
import css from "./Hero.module.css";

/* fontes só da loja de exemplo: sem preload, baixam quando o estilo é usado */
const classica = localFont({
  src: "../fonts/fraunces-600.woff2",
  weight: "600",
  variable: "--font-classica",
  adjustFontFallback: "Times New Roman",
  preload: false,
});
const marcante = localFont({
  src: "../fonts/archivo-800-italico.woff2",
  weight: "800",
  style: "italic",
  variable: "--font-marcante",
  preload: false,
});

const classeEstilo = [css.moderna, css.classica, css.marcante];

export default function Hero() {
  const [loja, setLoja] = useState(inicial);
  /* numa coluna só não há controles: as lojas se revezam em laço */
  const [laco, setLaco] = useState(false);
  const parar = useRef<() => void>(() => {});
  const previa = useRef<HTMLDivElement>(null);

  /* o corte é o mesmo de Hero.module.css. `ramo` aponta para listas
     diferentes nos dois modos, por isso a loja volta à inicial */
  useEffect(() => {
    const duasColunas = window.matchMedia("(min-width: 1100px)");
    const ajustar = () => {
      setLaco(!duasColunas.matches);
      setLoja(inicial);
    };
    if (!duasColunas.matches) ajustar();
    duasColunas.addEventListener("change", ajustar);
    return () => duasColunas.removeEventListener("change", ajustar);
  }, []);

  /* Laço: apaga o nome, digita o próximo e a loja muda junto. Só anda
     com a prévia na tela e fica parado com movimento reduzido. */
  useEffect(() => {
    const alvo = previa.current;
    if (!laco || !alvo) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let espera: ReturnType<typeof setTimeout>;
    let atual = 0;
    let letras = lojas[0].loja.length;
    let apagando = true;

    const passo = () => {
      if (!apagando) letras += 1;
      else if (letras > 1) letras -= 1;
      else {
        apagando = false;
        atual = (atual + 1) % lojas.length;
      }
      const { loja: nome, cor, estilo } = lojas[atual];
      const digitado = nome.slice(0, letras);
      const ramo = !apagando && letras > 1 ? atual : null;
      const fim = !apagando && letras === nome.length;
      setLoja((antes) => ({
        nome: digitado,
        ramo: ramo ?? antes.ramo,
        cor: fim ? cor : antes.cor,
        estilo: fim ? estilo : antes.estilo,
      }));
      if (fim) apagando = true;
      espera = setTimeout(passo, fim ? 2300 : apagando ? 45 : 95);
    };

    const visivel = new IntersectionObserver(([entrada]) => {
      clearTimeout(espera);
      if (!entrada.isIntersecting) return;
      /* fotos prontas antes da troca, para a loja não piscar */
      for (const { capa } of lojas) new window.Image().src = capa.foto;
      espera = setTimeout(passo, 1600);
    });
    visivel.observe(alvo);
    return () => {
      visivel.disconnect();
      clearTimeout(espera);
    };
  }, [laco]);

  /* Computador: a demonstração digita e troca as cores uma volta só.
     Para no primeiro toque e nem começa com movimento reduzido. */
  useEffect(() => {
    if (!window.matchMedia("(min-width: 1100px)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let espera: ReturnType<typeof setTimeout>;
    let ativa = true;
    parar.current = () => {
      ativa = false;
      clearTimeout(espera);
    };

    const digitar = (marca: number, letra: number) => {
      const alvo = demonstracao[marca];
      if (!ativa || !alvo) return;
      const fim = letra === alvo.nome.length;
      setLoja((atual) => ({
        nome: alvo.nome.slice(0, letra),
        ramo: letra >= 3 ? alvo.ramo : atual.ramo,
        cor: fim ? alvo.cor : atual.cor,
        estilo: fim ? alvo.estilo : atual.estilo,
      }));
      espera = setTimeout(
        () => (fim ? digitar(marca + 1, 1) : digitar(marca, letra + 1)),
        fim ? 2600 : 90,
      );
    };

    espera = setTimeout(() => digitar(0, 1), 1700);
    return () => parar.current();
  }, []);

  const mudar = (parte: Partial<typeof inicial>) => {
    parar.current();
    setLoja((atual) => ({ ...atual, ...parte }));
  };

  const ramo = laco ? lojas[loja.ramo] : ramos[loja.ramo];
  const cor = cores[loja.cor];
  const nome = loja.nome.trim() || textos.semNome;

  /* a cor escolhida vale só dentro da prévia; o resto da página segue
     a paleta da Nowzecom */
  const marca = {
    "--marca": cor.cor,
    "--marca-sobre": cor.sobre,
    "--marca-clara": cor.clara,
    "--marca-texto": cor.noBranco,
  } as CSSProperties;

  const anuncio = (
    <div className={css.anuncio}>
      <div>
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i}>{ramo.anuncio}</span>
        ))}
      </div>
    </div>
  );

  return (
    <section id="hero" className={css.hero}>
      <div className={css.grade}>
        <div className={css.texto}>
          {/* H1 único da página; o <br> separa as duas frases */}
          <h1>
            {hero.titleLine1}
            <br />
            {hero.titleLine2}
          </h1>
          <p>{hero.subtitle}</p>
        </div>

        <div className={css.acao}>
          <a href={hero.ctaPrimaryHref} className="btn btn-lg btn-primary w-full sm:w-auto">
            {hero.ctaPrimary}
          </a>
        </div>

        <div className={css.painel}>
          <div>
            <label htmlFor="montador-nome">{textos.nome}</label>
            <input
              id="montador-nome"
              type="text"
              maxLength={18}
              autoComplete="off"
              value={loja.nome}
              onFocus={() => parar.current()}
              onChange={(e) => mudar({ nome: e.target.value })}
            />
          </div>
          <Opcoes
            titulo={textos.ramo}
            itens={ramos.map((r) => r.nome)}
            ativo={loja.ramo}
            escolher={(i) => mudar({ ramo: i })}
          />
          <fieldset>
            <legend>{textos.cor}</legend>
            <div className={css.linha}>
              {cores.map((c, i) => (
                <button
                  key={c.nome}
                  type="button"
                  className={css.cor}
                  style={{ backgroundColor: c.cor }}
                  aria-label={c.nome}
                  aria-pressed={i === loja.cor}
                  onClick={() => mudar({ cor: i })}
                />
              ))}
            </div>
          </fieldset>
          <Opcoes
            titulo={textos.estilo}
            itens={estilos}
            ativo={loja.estilo}
            escolher={(i) => mudar({ estilo: i })}
          />
        </div>

        {/* Ilustração, não interface: um rótulo só para leitor de tela,
            sem anunciar produto e preço inventados como se fossem reais */}
        <div
          ref={previa}
          role="img"
          aria-label={laco ? textos.laco : `Prévia da loja ${nome}, com a cor ${cor.nome.toLowerCase()} e estilo ${estilos[loja.estilo].toLowerCase()}`}
          className={`${css.previa} ${classica.variable} ${marcante.variable} ${classeEstilo[loja.estilo]}`}
          style={marca}
        >
          <div className={css.janela}>
            <div className={css.barra}>
              <i />
              <i />
              <i />
              <span>{textos.rotulo}</span>
            </div>
            {anuncio}
            <div className={css.topo}>
              <strong className={css.logo}>{nome}</strong>
              <div className={css.menu}>
                <b>Novidades</b>
                <span>{ramo.menu}</span>
                <span>Contato</span>
              </div>
              <span className={css.sacola}>
                Sacola <i>2</i>
              </span>
            </div>
            <div className={css.banner}>
              <div>
                <p className={css.frase}>{ramo.frase}</p>
                <span className={css.botao}>Ver coleção</span>
              </div>
              <Foto src={ramo.capa.foto} tamanho={506} prioridade />
            </div>
            <div className={css.vitrine}>
              <div className={css.titulo}>
                <b>Mais vendidos</b>
                <span>Ver todos</span>
              </div>
              <div className={css.produtos}>
                {ramo.itens.map((p) => (
                  <div key={p.nome}>
                    <div className={css.foto}>
                      <Foto src={p.foto} tamanho={506} />
                      <em>{p.selo}</em>
                    </div>
                    <p>{p.nome}</p>
                    <div className={css.preco}>
                      <b>{p.preco}</b>
                      <i>+</i>
                    </div>
                  </div>
                ))}
              </div>
              <div className={css.rodape}>
                <b>{nome}</b>
                <span>Receba as novidades</span>
              </div>
            </div>
          </div>

          <div className={css.celular}>
            <div>
              {anuncio}
              <div className={css.celularTopo}>
                <strong className={css.logo}>{nome}</strong>
              </div>
              <div className={css.celularFoto}>
                <Foto src={ramo.capa.foto} tamanho={506} />
              </div>
              <div className={css.celularBanner}>
                <p className={css.frase}>{ramo.frase}</p>
                <span className={css.botao}>Ver coleção</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Foto({
  src,
  tamanho,
  prioridade = false,
}: {
  src: string;
  tamanho: number;
  prioridade?: boolean;
}) {
  return (
    <Image src={src} alt="" width={tamanho} height={tamanho} priority={prioridade} unoptimized />
  );
}

function Opcoes({
  titulo,
  itens,
  ativo,
  escolher,
}: {
  titulo: string;
  itens: string[];
  ativo: number;
  escolher: (indice: number) => void;
}) {
  return (
    <fieldset>
      <legend>{titulo}</legend>
      <div className={css.linha}>
        {itens.map((item, i) => (
          <button
            key={item}
            type="button"
            className={css.opcao}
            aria-pressed={i === ativo}
            onClick={() => escolher(i)}
          >
            {item}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
