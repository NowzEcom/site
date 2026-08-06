import {
  BarChart3,
  Check,
  MessageCircle,
  ShoppingBag,
  X,
} from "lucide-react";
import { comparison } from "@/data/content";
import Reveal from "./Reveal";

export default function Comparison() {
  return (
    <section className="section overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(109,40,217,0.5) 0%, rgba(37,99,235,0.2) 45%, transparent 70%)",
        }}
      />

      <div className="wrap relative">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-10">
          {/* Outras plataformas — painel fantasma */}
          <Reveal>
            <div className="text-center">
              <h3 className="heading-tight text-3xl font-extrabold sm:text-4xl">
                {comparison.othersTitle}{" "}
                <span className="text-danger">{comparison.othersHighlight}</span>
              </h3>
              <p className="mt-3 text-sm text-text-muted">
                {comparison.othersSubtitle}
              </p>
            </div>
            <div className="ghost-panel mt-8 p-8 sm:p-10">
              <ul className="space-y-5">
                {comparison.othersPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-white/60"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-danger/30 bg-danger/10">
                      <X size={11} className="text-danger" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Nowzecom — painel iluminado */}
          <Reveal delay={0.15}>
            <div className="text-center">
              <h3 className="heading-tight gradient-text text-3xl font-extrabold sm:text-4xl">
                {comparison.ourTitle}
              </h3>
              <p className="mt-3 text-sm font-semibold text-white">
                {comparison.ourSubtitle}
              </p>
            </div>
            <div className="ghost-panel relative mt-8 border-white/15 p-8 shadow-[0_0_60px_rgba(109,40,217,0.15)] sm:p-10">
              <div
                aria-hidden
                className="pointer-events-none absolute -top-px left-[15%] right-[15%] h-px bg-gradient-to-r from-transparent via-violet-300/70 to-transparent"
              />
              <ul className="space-y-5">
                {comparison.ourPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-white/90"
                  >
                    <span className="icon-tile mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center !rounded-full">
                      <Check size={11} className="text-white" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* ícones glossy flutuando entre os painéis */}
        <Reveal delay={0.3} className="relative -mt-6 hidden justify-center lg:flex">
          <div className="flex items-center gap-5">
            <div className="icon-tile flex h-14 w-14 rotate-[-9deg] items-center justify-center">
              <ShoppingBag size={24} className="text-white" />
            </div>
            <div className="icon-tile flex h-16 w-16 rotate-[6deg] items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),inset_0_-6px_12px_rgba(0,0,0,0.35),0_12px_28px_rgba(190,40,80,0.45)]" style={{ backgroundImage: "linear-gradient(145deg,#f43f5e,#dc2626)" }}>
              <BarChart3 size={26} className="text-white" />
            </div>
            <div className="icon-tile flex h-14 w-14 rotate-[-4deg] items-center justify-center" style={{ backgroundImage: "linear-gradient(145deg,#22c55e,#0d9488)" }}>
              <MessageCircle size={24} className="text-white" />
            </div>
          </div>
        </Reveal>

        {/* badge central pinado */}
        <Reveal delay={0.4} className="mt-14 flex justify-center">
          <span className="inline-flex items-center rounded-lg border border-accent-blue/40 bg-bg-alt/80 px-5 py-2 text-sm font-medium text-white/90 shadow-[0_0_24px_rgba(47,107,255,0.2)] backdrop-blur">
            Tudo em uma única plataforma
          </span>
        </Reveal>
      </div>
    </section>
  );
}
