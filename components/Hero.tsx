"use client";

import { motion } from "framer-motion";
import { ArrowRight, CalendarDays } from "lucide-react";
import { hero } from "@/data/content";
import DashboardMockup from "./DashboardMockup";

const sparkles = [
  { top: "12%", left: "22%", delay: "0s" },
  { top: "20%", left: "76%", delay: "0.8s" },
  { top: "34%", left: "12%", delay: "1.6s" },
  { top: "8%", left: "55%", delay: "2.2s" },
  { top: "42%", left: "88%", delay: "1.1s" },
  { top: "52%", left: "30%", delay: "0.4s" },
  { top: "48%", left: "64%", delay: "1.9s" },
];

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden pb-28 pt-40 sm:pt-52">
      {/* cortinas de glow roxo nas laterais (referência) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[420px] top-[-120px] h-[900px] w-[700px] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(109,40,217,0.5) 0%, rgba(76,29,149,0.2) 45%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[420px] top-[-80px] h-[900px] w-[700px] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(88,28,135,0.5) 0%, rgba(37,99,235,0.15) 50%, transparent 70%)",
        }}
      />

      {/* sparkles */}
      {sparkles.map((s, i) => (
        <span
          key={i}
          aria-hidden
          className="sparkle"
          style={{ top: s.top, left: s.left, animationDelay: s.delay }}
        />
      ))}

      <div className="wrap relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7 }}
        >
          <span className="badge">{hero.badge}</span>
        </motion.div>

        <motion.h1
          className="heading-tight mx-auto mt-8 max-w-5xl text-[38px] font-extrabold leading-[1.05] sm:text-5xl lg:text-[64px]"
          initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.12 }}
        >
          {hero.titleLine1}
          <br />
          <span className="gradient-text">{hero.titleLine2}</span>
        </motion.h1>

        <motion.p
          className="mx-auto mt-7 max-w-2xl text-lg font-medium text-white/85 sm:text-2xl"
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.24 }}
        >
          {hero.subtitle}
        </motion.p>

        <motion.p
          className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-text-muted"
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.34 }}
        >
          {hero.paragraph}
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.44 }}
        >
          <a href="/planos" className="btn btn-lg btn-primary">
            {hero.ctaPrimary}
            <ArrowRight size={18} />
          </a>
          <a href="/demo" className="btn btn-lg btn-ghost">
            <CalendarDays size={18} />
            {hero.ctaSecondary}
          </a>
        </motion.div>

        {/* mockup com arco de luz no horizonte */}
        <div className="relative mt-24">
          <div aria-hidden className="light-arc -top-16" />
          <span aria-hidden className="sparkle" style={{ top: "-40px", left: "38%", animationDelay: "0.5s" }} />
          <span aria-hidden className="sparkle" style={{ top: "-58px", left: "58%", animationDelay: "1.4s" }} />
          <span aria-hidden className="sparkle" style={{ top: "-20px", left: "70%", animationDelay: "2.1s" }} />
          <DashboardMockup />
        </div>
      </div>
    </section>
  );
}
