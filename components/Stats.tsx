import { MousePointer2 } from "lucide-react";
import { brand, stats } from "@/data/content";
import Reveal from "./Reveal";

export default function Stats() {
  return (
    <section className="section section-alt overflow-hidden">
      {/* cursores estilo Figma — assinatura da página.
          Um em laranja (a marca), outro em tinta (o lojista). */}
      <div className="figma-cursor left-[8%] top-[22%] hidden lg:block">
        <MousePointer2 size={16} className="fill-accent text-accent" />
        <span className="figma-label ml-3 inline-block bg-accent text-ink">
          {brand.name.toUpperCase()}
        </span>
      </div>
      <div
        className="figma-cursor bottom-[22%] right-[9%] hidden lg:block"
        style={{ animationDelay: "1.4s" }}
      >
        <MousePointer2
          size={16}
          className="-scale-x-100 fill-ink text-ink"
        />
        <span className="figma-label ml-3 inline-block bg-ink text-white">
          VOCÊ
        </span>
      </div>

      <div className="wrap">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1} className="text-center">
              <p className="heading-tight text-4xl font-semibold text-ink [font-variant-numeric:tabular-nums] sm:text-5xl">
                {stat.value}
              </p>
              {/* traço laranja no lugar do brilho roxo que existia antes */}
              <span
                aria-hidden
                className="mx-auto mt-4 block h-0.5 w-8 rounded-full bg-accent"
              />
              <p className="mx-auto mt-4 max-w-[180px] text-sm leading-relaxed text-text-muted">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
