import { MousePointer2 } from "lucide-react";
import { brand, stats } from "@/data/content";
import Reveal from "./Reveal";

export default function Stats() {
  return (
    <section className="section overflow-hidden">
      {/* cursores estilo Figma — assinatura da página */}
      <div className="figma-cursor left-[12%] top-[18%] hidden md:block">
        <MousePointer2 size={18} className="fill-accent-blue text-accent-blue" />
        <span
          className="figma-label ml-3 inline-block"
          style={{ backgroundImage: "linear-gradient(180deg,#3d78ff,#2456e6)" }}
        >
          {brand.name.toUpperCase()}
        </span>
      </div>
      <div
        className="figma-cursor bottom-[16%] right-[14%] hidden md:block"
        style={{ animationDelay: "1.4s" }}
      >
        <MousePointer2
          size={18}
          className="-scale-x-100 fill-violet-500 text-violet-500"
        />
        <span
          className="figma-label ml-3 inline-block"
          style={{ backgroundImage: "linear-gradient(180deg,#8b5cf6,#6d28d9)" }}
        >
          VOCÊ
        </span>
      </div>

      <div className="wrap">
        <div className="grid grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1} className="text-center">
              <p className="heading-tight text-5xl font-extrabold text-white [text-shadow:0_0_40px_rgba(139,92,246,0.45)] sm:text-6xl">
                {stat.value}
              </p>
              <p className="mx-auto mt-3 max-w-[180px] text-sm text-text-muted">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
