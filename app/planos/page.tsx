import type { Metadata } from "next";
import { ArrowRight, CreditCard, Headphones, ShieldCheck } from "lucide-react";
import { brand, plans } from "@/data/content";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Faq from "@/components/Faq";
import Badge from "@/components/Badge";
import Reveal from "@/components/Reveal";
import PlansPricing from "@/components/PlansPricing";

export const metadata: Metadata = {
  alternates: { canonical: "/planos" },
  title: `Planos — ${brand.name}`,
  description:
    "Um plano para cada fase da sua operação. Escolha o ciclo de cobrança e comece hoje.",
};

const garantias = [
  {
    icon: ShieldCheck,
    title: "Sem fidelidade",
    text: "Cancele quando quiser. O acesso continua até o fim do período pago.",
  },
  {
    icon: CreditCard,
    title: "Sem taxa por venda",
    text: "Você paga só a assinatura. O dinheiro das vendas vai direto para você.",
  },
  {
    icon: Headphones,
    title: "Suporte humano",
    text: "Atendimento de gente de verdade em todos os planos, sem robô no meio.",
  },
];

export default function PlanosPage() {
  return (
    <main>
      <Header />

      <section className="section pt-32 sm:pt-36">
        <div className="wrap relative">
          <Reveal className="text-center">
            <Badge>{plans.badge}</Badge>
            <h1 className="section-title mx-auto mt-7 max-w-3xl">
              {plans.titleLine1}
              <br />
              {plans.titleLine2}
            </h1>
            <p className="section-sub mx-auto mt-6 max-w-2xl">
              {plans.subtitle}
            </p>
          </Reveal>

          <PlansPricing />

          <Reveal delay={0.3} className="mt-10 text-center">
            <p className="text-sm text-text-muted">{plans.note}</p>
          </Reveal>
        </div>
      </section>

      {/* garantias — o que vale para todos os planos */}
      <section className="section section-alt">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
            {garantias.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 0.08}
                from={i === 0 ? "left" : i === 2 ? "right" : "up"}
              >
                <item.icon size={22} strokeWidth={1.5} className="text-ink" />
                <h3 className="mt-4 text-[17px] font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-text-muted">
                  {item.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Faq />

      {/* fecho: quem ainda está em dúvida fala com o time */}
      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="card-brand flex flex-col items-center gap-6 px-8 py-12 text-center sm:px-12">
              <h2 className="heading-tight max-w-xl text-2xl font-semibold text-white sm:text-3xl">
                Ainda em dúvida sobre qual plano escolher?
              </h2>
              <p className="max-w-lg text-[15px] leading-relaxed text-white/65">
                Fale com o nosso time. A gente olha a sua operação e diz qual
                plano faz sentido — sem empurrar o mais caro.
              </p>
              <a href="/demo" className="btn btn-md btn-accent">
                Falar com um especialista
                <ArrowRight size={16} strokeWidth={1.75} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
