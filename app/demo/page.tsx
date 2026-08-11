import type { Metadata } from "next";
import { Check } from "lucide-react";
import { brand, demo } from "@/data/content";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Badge from "@/components/Badge";
import Reveal from "@/components/Reveal";
import DemoForm from "@/components/DemoForm";

export const metadata: Metadata = {
  alternates: { canonical: "/demo" },
  title: `Agendar demo — ${brand.name}`,
  description:
    "Agende 30 minutos com um especialista e veja a Nowzecom funcionando na prática.",
};

export default function DemoPage() {
  return (
    <main>
      <Header />

      <section className="section overflow-hidden pt-40 sm:pt-52">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-[300px] top-1/4 h-[600px] w-[600px] rounded-full opacity-25 blur-3xl"
          style={{
            background:
              "none",
          }}
        />

        <div className="wrap relative">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
            {/* coluna esquerda — pitch */}
            <Reveal>
              <Badge>{demo.badge}</Badge>
              <h1 className="section-title mt-7">
                {demo.titleLine1}
                <br />
                <span className="gradient-text">{demo.titleLine2}</span>
              </h1>
              <p className="section-sub mt-6 max-w-md">{demo.subtitle}</p>

              <ul className="mt-10 space-y-4">
                {demo.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-[15px] text-text-muted"
                  >
                    <span className="icon-tile mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center !rounded-full">
                      {/* sem className: o ícone usa currentColor e herda
                          o branco que .icon-tile define. Com text-ink
                          ficava preto sobre o fundo preto do tile. */}
                      <Check size={11} strokeWidth={3} />
                    </span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* coluna direita — formulário */}
            <Reveal delay={0.15}>
              <DemoForm />
            </Reveal>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
