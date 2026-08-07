import Image from "next/image";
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
            "none",
        }}
      />

      <div className="wrap relative">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-10">
          {/* Outras plataformas — painel fantasma */}
          <Reveal from="left">
            <div className="text-center">
              <h3 className="heading-tight text-3xl font-semibold sm:text-4xl">
                {comparison.othersTitle}{" "}
                <span className="text-text-muted">{comparison.othersHighlight}</span>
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
                    className="flex items-start gap-3 text-sm text-text-muted"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-danger/30 bg-danger/10">
                      <X size={11} className="text-text-muted" />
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
              <h3 className="heading-tight gradient-text text-3xl font-semibold sm:text-4xl">
                {comparison.ourTitle}
              </h3>
              <p className="mt-3 text-sm font-semibold text-ink">
                {comparison.ourSubtitle}
              </p>
            </div>
            <div className="ghost-panel relative mt-8 border-border p-8  sm:p-10">
              <div
                aria-hidden
                className="pointer-events-none absolute -top-px left-[15%] right-[15%] h-px bg-border"
              />
              <ul className="space-y-5">
                {comparison.ourPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-text-muted"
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
            <div className="icon-tile flex h-16 w-16 rotate-[6deg] items-center justify-center " style={{ backgroundImage: "none" }}>
              <BarChart3 size={26} className="text-white" />
            </div>
            <div className="icon-tile flex h-14 w-14 rotate-[-4deg] items-center justify-center" style={{ backgroundImage: "none" }}>
              <MessageCircle size={24} className="text-white" />
            </div>
          </div>
        </Reveal>

        {/* badge central pinado */}
        <Reveal delay={0.4} className="mt-14 flex justify-center">
          <span className="inline-flex items-center rounded-control border border-border bg-surface px-5 py-2 text-sm font-medium text-text-muted  backdrop-blur">
            Tudo em uma única plataforma
          </span>
        </Reveal>

        {/* logo da marca fechando a seção, com anéis saindo do centro */}
        <Reveal delay={0.5}>
          <div className="relative mt-16 flex h-[220px] items-center justify-center">
            <span aria-hidden className="halo-ring halo-ring--ink" />
            <span
              aria-hidden
              className="halo-ring halo-ring--ink halo-ring--2"
            />
            <span
              aria-hidden
              className="halo-ring halo-ring--ink halo-ring--3"
            />
            <Image
              src="/brand/nowzecom-icon.svg"
              alt=""
              width={512}
              height={512}
              unoptimized
              className="logo-float relative z-10 h-24 w-24 rounded-[26px]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
