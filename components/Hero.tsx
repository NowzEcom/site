"use client";

import { motion } from "framer-motion";
import { ArrowRight, CalendarDays } from "lucide-react";
import { hero, visibilidade } from "@/data/content";
import DashboardMockup from "./DashboardMockup";

export default function Hero() {
  return (
    /* fundo creme, sem cortina de glow: no claro o hero se sustenta no espaço */
    <section id="hero" className="relative overflow-hidden pb-20 pt-32 sm:pt-40">
      <div className="wrap relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="badge">{hero.badge}</span>
        </motion.div>

        {/* H1 único da página. O <br> vale nos dois tamanhos: são duas
            frases, e no mobile — onde cada uma ocupa duas linhas — o
            corte entre elas é o que mantém a leitura. Sem ele, o
            balanceamento juntava "A plataforma" ao fim da primeira.
            Sem text-balance também: com ele, o mobile quebrava dentro
            de "e-commerce", no hífen, para equilibrar as linhas. */}
        <motion.h1
          className="heading-tight mx-auto mt-7 max-w-4xl text-[34px] font-semibold leading-[1.06] sm:text-[56px]"
          style={{ letterSpacing: "-0.035em" }}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          {hero.titleLine1}
          <br />
          {hero.titleLine2}
        </motion.h1>

        <motion.p
          className="mx-auto mt-6 max-w-[640px] text-[17px] leading-relaxed text-text-muted sm:text-lg"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16 }}
        >
          {hero.subtitle}
        </motion.p>

        <motion.div
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {/* no mobile os dois botões ocupam a largura toda: alvo de
              toque inteiro em vez de dois retângulos centrais */}
          <a href={hero.ctaPrimaryHref} className="btn btn-lg btn-primary w-full sm:w-auto">
            {hero.ctaPrimary}
            <ArrowRight size={18} strokeWidth={1.75} />
          </a>
          <a href="/demo" className="btn btn-lg btn-ghost w-full sm:w-auto">
            <CalendarDays size={17} strokeWidth={1.75} />
            {hero.ctaSecondary}
          </a>
        </motion.div>

        <motion.p
          className="mt-5 text-[13px] font-medium uppercase tracking-widest text-text-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.36 }}
        >
          {hero.microcopy}
        </motion.p>

        <div className="relative mt-16 sm:mt-20">
          <DashboardMockup />
          {/* a prova visual é uma ilustração; dizer isso em voz alta é
              mais barato que perder a confiança de quem repara — mas em
              uma linha, que a etiqueta dentro do painel já repete */}
          <p className="mt-4 text-[13px] text-text-muted">
            {visibilidade.demoNoteCurta}
          </p>
        </div>
      </div>
    </section>
  );
}
