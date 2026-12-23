import type { Metadata } from "next";
import { ArrowRight, Award, HeadsetIcon, Repeat } from "lucide-react";
import { brand, parceiros } from "@/data/content";
import { empresa } from "@/data/empresa";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Badge from "@/components/Badge";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  alternates: { canonical: "/parceiros" },
  title: `Seja parceiro — ${brand.name}`,
  description:
    "Agências, consultores e desenvolvedores que criam lojas Nowzecom ganham comissão recorrente.",
};

const icons = [Repeat, HeadsetIcon, Award];

export default function ParceirosPage() {
  return (
    <main>
      <Header />

      <section className="section overflow-hidden pt-40 sm:pt-52">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-[300px] top-1/3 h-[600px] w-[600px] rounded-full opacity-25 blur-3xl"
          style={{
            background:
              "none",
          }}
        />

        <div className="wrap relative">
          <Reveal className="text-center">
            <Badge>{parceiros.badge}</Badge>
            <h1 className="section-title mx-auto mt-7 max-w-3xl">
              {parceiros.titleLine1}
              <br />
              <span className="gradient-text">{parceiros.titleLine2}</span>
            </h1>
            <p className="section-sub mx-auto mt-6 max-w-2xl">
              {parceiros.subtitle}
            </p>
          </Reveal>

          <div className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {parceiros.benefits.map((benefit, i) => {
              const Icon = icons[i % icons.length];
              return (
                <Reveal key={benefit.title} delay={i * 0.1}>
                  <div className="card-lux h-full p-7">
                    <span className="icon-tile flex h-11 w-11 items-center justify-center">
                      {/* .icon-tile tem fundo tinta e já define color:#fff.
                          Com text-ink o ícone sumia no próprio tile. */}
                      <Icon size={19} />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold text-ink">
                      {benefit.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-muted">
                      {benefit.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.3}>
            <div className="card-brand glow mx-auto mt-16 flex max-w-3xl flex-col items-center gap-6 p-10 text-center sm:flex-row sm:justify-between sm:text-left">
              <p className="text-lg font-semibold leading-relaxed text-ink">
                {parceiros.ctaText}
              </p>
              <a
                href={empresa.whatsapp.href}
                className="btn btn-md btn-white shrink-0"
              >
                {parceiros.ctaLabel}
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
