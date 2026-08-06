import type { Metadata } from "next";
import { ArrowRight, Quote } from "lucide-react";
import { brand, sobre } from "@/data/content";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Stats from "@/components/Stats";
import Badge from "@/components/Badge";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: `Sobre nós — ${brand.name}`,
  description:
    "Por que a Nowzecom existe: loja profissional para quem já vende pelo WhatsApp.",
};

const sparkles = [
  { top: "18%", left: "18%", delay: "0s" },
  { top: "26%", left: "80%", delay: "0.9s" },
  { top: "42%", left: "10%", delay: "1.7s" },
  { top: "12%", left: "60%", delay: "2.3s" },
  { top: "50%", left: "88%", delay: "1.2s" },
];

export default function SobrePage() {
  return (
    <main>
      <Header />

      {/* hero com cortinas de glow, como a home */}
      <section className="relative overflow-hidden pb-10 pt-40 sm:pt-52">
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
        {sparkles.map((s, i) => (
          <span
            key={i}
            aria-hidden
            className="sparkle"
            style={{ top: s.top, left: s.left, animationDelay: s.delay }}
          />
        ))}

        <div className="wrap relative z-10 text-center">
          <Reveal>
            <Badge>{sobre.badge}</Badge>
            <h1 className="section-title mx-auto mt-8 max-w-4xl">
              {sobre.titleLine1}
              <br />
              <span className="gradient-text">{sobre.titleLine2}</span>
            </h1>
            <p className="section-sub mx-auto mt-7 max-w-2xl">
              {sobre.subtitle}
            </p>
          </Reveal>
        </div>
      </section>

      {/* manifesto */}
      <section className="relative py-20 sm:py-24">
        <div className="wrap">
          <Reveal>
            <div className="mx-auto max-w-3xl space-y-6">
              {sobre.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 40)}
                  className="text-base leading-relaxed text-white/75 sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          {/* citação de posicionamento — painel iluminado, como o comparativo */}
          <Reveal delay={0.15}>
            <div className="ghost-panel relative mx-auto mt-14 max-w-3xl border-white/15 p-10 shadow-[0_0_60px_rgba(109,40,217,0.15)] sm:p-12">
              <div
                aria-hidden
                className="pointer-events-none absolute -top-px left-[15%] right-[15%] h-px bg-gradient-to-r from-transparent via-violet-300/70 to-transparent"
              />
              <span className="icon-tile flex h-11 w-11 items-center justify-center">
                <Quote size={18} className="text-white" />
              </span>
              <p className="heading-tight mt-6 text-xl font-bold leading-relaxed text-white sm:text-2xl">
                &ldquo;{sobre.quote}&rdquo;
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* faixa de números com os cursores, como a home */}
      <Stats />

      {/* valores */}
      <section className="relative pb-28">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {sobre.values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.1}>
                <div className="card-lux h-full p-7">
                  <h3 className="text-lg font-extrabold text-white">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-muted">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <div className="card-brand glow mx-auto mt-16 flex max-w-3xl flex-col items-center gap-6 p-10 text-center sm:flex-row sm:justify-between sm:text-left">
              <p className="text-lg font-semibold leading-relaxed text-white">
                Quer ver a plataforma funcionando com a sua loja?
              </p>
              <a href="/demo" className="btn btn-md btn-white shrink-0">
                Agendar demonstração
                <ArrowRight size={16} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
