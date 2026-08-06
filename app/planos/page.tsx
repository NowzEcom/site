import type { Metadata } from "next";
import { brand, plans } from "@/data/content";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Faq from "@/components/Faq";
import Badge from "@/components/Badge";
import Reveal from "@/components/Reveal";
import PlansPricing from "@/components/PlansPricing";

export const metadata: Metadata = {
  title: `Planos — ${brand.name}`,
  description:
    "Um plano para cada fase da sua operação. Escolha o ciclo de cobrança e comece hoje.",
};

export default function PlanosPage() {
  return (
    <main>
      <Header />

      <section className="section overflow-hidden pt-40 sm:pt-52">
        {/* glow radial atrás dos cards */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-24 h-[500px] w-[900px] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(109,40,217,0.5) 0%, rgba(37,99,235,0.2) 50%, transparent 70%)",
          }}
        />

        <div className="wrap relative">
          <Reveal className="text-center">
            <Badge>{plans.badge}</Badge>
            <h1 className="section-title mx-auto mt-7 max-w-3xl">
              {plans.titleLine1}
              <br />
              <span className="gradient-text">{plans.titleLine2}</span>
            </h1>
            <p className="section-sub mx-auto mt-6 max-w-2xl">
              {plans.subtitle}
            </p>
          </Reveal>

          <PlansPricing />

          <Reveal delay={0.3} className="mt-12 text-center">
            <p className="text-sm text-text-muted">{plans.note}</p>
          </Reveal>
        </div>
      </section>

      {/* dúvidas frequentes, como na referência */}
      <Faq />

      <Footer />
    </main>
  );
}
