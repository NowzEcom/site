"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { plans } from "@/data/content";
import Reveal from "./Reveal";

const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export default function PlansPricing() {
  const [billingKey, setBillingKey] = useState(plans.billing[0].key);
  const billing = plans.billing.find((b) => b.key === billingKey)!;

  return (
    <>
      {/* toggle de cobrança */}
      <Reveal delay={0.1} className="mt-10 flex justify-center">
        <div className="flex items-center gap-1 rounded-control border border-border bg-surface p-1">
          {plans.billing.map((option) => {
            const active = option.key === billingKey;
            return (
              <button
                key={option.key}
                type="button"
                onClick={() => setBillingKey(option.key)}
                aria-pressed={active}
                className={`flex h-9 items-center gap-2 rounded-[6px] px-4 text-sm font-medium transition-colors ${
                  active ? "bg-ink text-white" : "text-text-muted hover:text-ink"
                }`}
              >
                {option.label}
                {option.discount > 0 && (
                  <span
                    className={`rounded-[4px] px-1.5 py-0.5 text-[11px] font-medium tabular-nums ${
                      active ? "bg-white/15 text-white" : "bg-accent text-ink"
                    }`}
                  >
                    −{Math.round(option.discount * 100)}%
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* grid de planos */}
      <div className="mt-16 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-4">
        {plans.items.map((plan, i) => {
          const isBrand = plan.variant === "brand";
          const isPopular = plan.variant === "popular";
          const hasPrice = plan.monthly != null;

          const monthlyNow = hasPrice
            ? plan.monthly! * (1 - billing.discount)
            : 0;
          /* tudo calculado sobre os meses do ciclo escolhido, não
             sobre 12 fixos — senão o semestral anuncia o dobro. */
          const meses = billing.meses;
          const cheioNoCiclo = hasPrice ? plan.monthly! * meses : 0;
          const cobrancaAgora = monthlyNow * meses;

          return (
            <Reveal key={plan.name} delay={i * 0.07}>
              <div
                className={`relative flex h-full flex-col p-7 ${
                  isBrand
                    ? "card-brand"
                    : isPopular
                      ? "card-lux card-featured"
                      : "card-lux"
                }`}
              >
                {isPopular && plan.tag && (
                  <span className="badge-accent absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[6px] px-3 py-1 text-[12px] font-medium uppercase tracking-widest">
                    {plan.tag}
                  </span>
                )}

                {/* nome + descrição — altura fixa para os 4 cards alinharem */}
                <h3
                  className={`text-xl font-semibold ${
                    isBrand ? "text-white" : "text-ink"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`mt-2 min-h-11 text-sm leading-relaxed ${
                    isBrand ? "text-white/70" : "text-text-muted"
                  }`}
                >
                  {plan.description}
                </p>

                {/* bloco de preço — min-h alinha o CTA dos 4 na mesma linha.
                    144px = altura do card cujo texto "à vista" quebra em
                    duas linhas; abaixo disso o Starter subia 9px. */}
                <div
                  className={`mt-5 min-h-[144px] border-t pt-5 ${
                    isBrand ? "border-white/12" : "border-border"
                  }`}
                >
                  {hasPrice ? (
                    <>
                      <p
                        className={`text-xs line-through tabular-nums ${
                          billing.discount > 0
                            ? isBrand
                              ? "text-white/50"
                              : "text-faint"
                            : "invisible"
                        }`}
                      >
                        De {brl.format(cheioNoCiclo)}
                      </p>
                      <div className="mt-1 flex items-baseline gap-1">
                        <span
                          className={`heading-tight text-[34px] font-semibold tabular-nums ${
                            isBrand ? "text-white" : "text-ink"
                          }`}
                        >
                          {brl.format(monthlyNow)}
                        </span>
                        {/* o "/mês" precisa dizer de qual ciclo, senão o
                            número grande é lido como cobrança mensal */}
                        <span
                          className={`text-sm ${
                            isBrand ? "text-white/70" : "text-text-muted"
                          }`}
                        >
                          {billing.discount > 0
                            ? `/mês no ${billing.label.toLowerCase()}`
                            : "/mês"}
                        </span>
                      </div>
                      {/* o valor realmente cobrado sai de 12px cinza para
                          14px na cor do texto: é a informação que decide
                          a compra e estava em corpo de nota de rodapé */}
                      <p
                        className={`mt-2.5 text-sm font-medium leading-relaxed ${
                          isBrand ? "text-white/85" : "text-ink"
                        }`}
                      >
                        {billing.discount > 0
                          ? `Você paga ${brl.format(cobrancaAgora)} à vista, a cada ${meses} meses`
                          : "Cobrança mensal, sem fidelidade"}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="invisible text-xs">.</p>
                      <div className="mt-1">
                        <span
                          className={`heading-tight whitespace-nowrap text-[34px] font-semibold ${
                            isBrand ? "text-white" : "text-ink"
                          }`}
                        >
                          {plan.priceLabel}
                        </span>
                      </div>
                      <p
                        className={`mt-2.5 text-[12px] leading-relaxed ${
                          isBrand ? "text-white/60" : "text-text-muted"
                        }`}
                      >
                        proposta sob medida para a sua operação
                      </p>
                    </>
                  )}
                </div>

                {/* CTA */}
                <a
                  href={plan.ctaHref}
                  className={`btn btn-md mt-6 w-full ${
                    isBrand
                      ? "btn-white"
                      : isPopular
                        ? "btn-primary"
                        : "btn-ghost"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight size={16} strokeWidth={1.75} />
                </a>

                {/* features */}
                <p
                  className={`mt-8 text-[12px] font-medium uppercase tracking-widest ${
                    isBrand ? "text-white/50" : "text-faint"
                  }`}
                >
                  {plans.featuresLabel}
                </p>
                <ul className="mt-4 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                        isBrand ? "text-white/80" : "text-text-muted"
                      }`}
                    >
                      {/* check sem círculo: 24 bolinhas laranja pesavam
                          demais para uma cor que é acento */}
                      <Check
                        size={15}
                        strokeWidth={2.25}
                        className="mt-0.5 shrink-0 text-accent"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
