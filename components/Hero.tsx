"use client";

import { motion } from "framer-motion";
import { ArrowRight, CalendarDays } from "lucide-react";
import { hero } from "@/data/content";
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

        <motion.h1
          className="heading-tight mx-auto mt-7 max-w-3xl text-[36px] font-semibold leading-[1.05] sm:text-[56px]"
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
          className="mx-auto mt-6 max-w-[620px] text-[17px] leading-relaxed text-text-muted sm:text-xl"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16 }}
        >
          {hero.subtitle}
        </motion.p>

        <motion.p
          className="mx-auto mt-4 max-w-[620px] text-[15px] leading-relaxed text-text-muted"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22 }}
        >
          {hero.paragraph}
        </motion.p>

        <motion.div
          className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <a href="/planos" className="btn btn-lg btn-primary">
            {hero.ctaPrimary}
            <ArrowRight size={18} strokeWidth={1.75} />
          </a>
          <a href="/demo" className="btn btn-lg btn-ghost">
            <CalendarDays size={17} strokeWidth={1.75} />
            {hero.ctaSecondary}
          </a>
        </motion.div>

        <div className="relative mt-20">
          <DashboardMockup />
        </div>
      </div>
    </section>
  );
}
