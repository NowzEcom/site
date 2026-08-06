import { ArrowRight, Store } from "lucide-react";
import { niches } from "@/data/content";
import Badge from "./Badge";
import Reveal from "./Reveal";
import Typewriter from "./Typewriter";

export default function Niches() {
  return (
    <section id="nichos" className="section overflow-hidden">
      <div className="wrap">
        <Reveal className="text-center">
          <Badge>{niches.badge}</Badge>
          <h2 className="section-title mx-auto mt-7 max-w-3xl">
            {niches.title}
          </h2>
          <p className="section-sub mx-auto mt-6 max-w-2xl">
            {niches.subtitle}
          </p>
          <p className="mt-6 font-mono text-sm tracking-wide text-white/50">
            feita para{" "}
            <Typewriter
              words={niches.items.map((item) => item.title.toLowerCase())}
              className="font-bold text-white"
            />
          </p>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {niches.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div className="card-lux h-full p-7">
                <p className="text-xs font-extrabold tracking-[0.2em] text-accent-blue">
                  {item.title}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}

          {/* card final com CTA */}
          <Reveal delay={niches.items.length * 0.08}>
            <div
              id="planos"
              className="card-brand glow relative flex h-full flex-col justify-between overflow-hidden p-7"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/20 blur-3xl"
              />
              <p className="relative text-[15px] font-semibold leading-relaxed text-white">
                {niches.ctaCardText}
              </p>
              <a
                href="/planos"
                className="btn btn-sm btn-white relative mt-6"
              >
                {niches.ctaLabel}
                <ArrowRight size={16} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {/* marquee de logos: 3 trilhas, direções e velocidades diferentes */}
      <div className="relative mt-24 space-y-4 overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)]">
        {[
          { anim: "marquee-a", logos: niches.logos },
          { anim: "marquee-b", logos: [...niches.logos].reverse() },
          {
            anim: "marquee-c",
            logos: [...niches.logos.slice(3), ...niches.logos.slice(0, 3)],
          },
        ].map((row) => (
          <div key={row.anim} className={`flex w-max gap-5 pr-5 ${row.anim}`}>
            {[...row.logos, ...row.logos, ...row.logos, ...row.logos].map((logo, i) => (
              <div
                key={`${logo}-${i}`}
                className="flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] px-8 py-3 text-sm font-bold tracking-wide text-white/40 transition-colors hover:text-white/70"
              >
                <Store size={15} />
                {logo}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
