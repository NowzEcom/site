"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Plus } from "lucide-react";
import { faq } from "@/data/content";
import Badge from "./Badge";
import Reveal from "./Reveal";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[300px] top-1/3 h-[600px] w-[600px] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(109,40,217,0.5) 0%, transparent 70%)",
        }}
      />

      <div className="wrap relative">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          {/* coluna esquerda — fixa */}
          <Reveal>
            <div className="lg:sticky lg:top-32">
              <Badge>{faq.badge}</Badge>
              <h2 className="heading-tight mt-7 text-4xl font-extrabold leading-[1.06] sm:text-5xl">
                {faq.titleLine1}
                <br />
                <span className="gradient-text">{faq.titleLine2}</span>
              </h2>
              <p className="mt-6 max-w-sm text-base leading-relaxed text-text-muted">
                {faq.ctaText}
              </p>
              <a
                href="/demo"
                className="btn btn-md btn-primary mt-8"
              >
                <CalendarDays size={16} />
                {faq.ctaLabel}
              </a>
            </div>
          </Reveal>

          {/* coluna direita — acordeão editorial */}
          <Reveal delay={0.15}>
            <div className="border-t border-white/10">
              {faq.items.map((item, i) => {
                const isOpen = openIndex === i;
                const number = String(i + 1).padStart(2, "0");
                return (
                  <div key={item.q} className="border-b border-white/10">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="group flex w-full items-baseline gap-5 py-6 text-left sm:gap-7"
                    >
                      <span
                        className={`font-mono text-xs font-bold tracking-wider transition-colors ${
                          isOpen ? "text-accent-blue" : "text-white/30"
                        }`}
                      >
                        {number}
                      </span>
                      <span
                        className={`flex-1 text-[15px] font-semibold leading-snug transition-colors sm:text-base ${
                          isOpen
                            ? "text-white"
                            : "text-white/65 group-hover:text-white"
                        }`}
                      >
                        {item.q}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className={`flex h-7 w-7 shrink-0 translate-y-1 items-center justify-center rounded-full border transition-colors ${
                          isOpen
                            ? "border-accent-blue/60 bg-accent-blue/10 text-accent-blue"
                            : "border-white/15 text-white/50 group-hover:border-white/35 group-hover:text-white"
                        }`}
                      >
                        <Plus size={14} />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="flex gap-5 pb-7 sm:gap-7">
                            <span
                              aria-hidden
                              className="w-[26px] shrink-0 sm:w-[30px]"
                            />
                            <p className="max-w-xl border-l-2 border-violet-500/40 pl-5 text-sm leading-relaxed text-text-muted">
                              {item.a}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
