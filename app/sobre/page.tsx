import type { Metadata } from "next";
import { ArrowRight, Quote } from "lucide-react";
import { brand, sobre } from "@/data/content";
import { empresa } from "@/data/empresa";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Badge from "@/components/Badge";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  alternates: { canonical: "/sobre" },
  title: `Sobre nós — ${brand.name}`,
  description:
    "Por que a Nowzecom existe: a base para operar um e-commerce profissional sem carregar complexidade herdada.",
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
              "none",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-[420px] top-[-80px] h-[900px] w-[700px] rounded-full opacity-50 blur-3xl"
          style={{
            background:
              "none",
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
                  className="text-base leading-relaxed text-text-muted sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          {/* citação de posicionamento — painel iluminado, como o comparativo */}
          <Reveal delay={0.15}>
            <div className="ghost-panel relative mx-auto mt-14 max-w-3xl border-border p-10  sm:p-12">
              <div
                aria-hidden
                className="pointer-events-none absolute -top-px left-[15%] right-[15%] h-px bg-gradient-to-r from-transparent text-accent to-transparent"
              />
              <span className="icon-tile flex h-11 w-11 items-center justify-center">
                {/* mesmo caso: sem override, herda o branco do tile */}
                <Quote size={18} />
              </span>
              <p className="heading-tight mt-6 text-xl font-bold leading-relaxed text-ink sm:text-2xl">
                &ldquo;{sobre.quote}&rdquo;
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* A faixa de números saiu: os quatro indicadores (lojas
          criadas, pedidos por dia, volume vendido, uptime) não têm
          medição por trás. Volta quando houver número real medido. */}

      {/* valores */}
      <section className="relative pb-28">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {sobre.values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.1}>
                <div className="card-lux h-full p-7">
                  <h3 className="text-lg font-semibold text-ink">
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
              <p className="text-lg font-semibold leading-relaxed text-ink">
                Pronto para montar a sua loja?
              </p>
              <a href={empresa.cadastro} className="btn btn-md btn-white shrink-0">
                Criar minha loja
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
