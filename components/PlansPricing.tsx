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
        <div className="glass flex items-center gap-1 !rounded-full p-1.5">
          {plans.billing.map((option) => {
            const active = option.key === billingKey;
            return (
              <button
                key={option.key}
                type="button"
                onClick={() => setBillingKey(option.key)}
                className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 ${
                  active
                    ? "bg-white text-primary-from shadow-[0_4px_16px_rgba(0,0,0,0.35)]"
                    : "text-white/65 hover:text-white"
                }`}
              >
                {option.label}
                {option.discount > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      active
                        ? "bg-primary-from/10 text-primary-from"
                        : "bg-violet-500/25 text-violet-300"
                    }`}
                  >
                    -{Math.round(option.discount * 100)}%
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* grid de planos */}
      <div className="mt-14 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-4">
        {plans.items.map((plan, i) => {
          const isBrand = plan.variant === "brand";
          const isPopular = plan.variant === "popular";
          const hasPrice = plan.monthly != null;

          const monthlyNow = hasPrice
            ? plan.monthly! * (1 - billing.discount)
            : 0;
          const fullYear = hasPrice ? plan.monthly! * 12 : 0;
          const yearNow = monthlyNow * 12;

          return (
            <Reveal key={plan.name} delay={i * 0.08}>
              <div
                className={`relative flex h-full flex-col p-7 ${
                  isBrand
                    ? "card-brand glow"
                    : isPopular
                      ? "card-lux !border-violet-400/50 shadow-[0_0_50px_rgba(109,40,217,0.25)]"
                      : "card-lux"
                }`}
              >
                {isPopular && plan.tag && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary-from shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
                    ⚡ {plan.tag}
                  </span>
                )}

                {/* nome + descrição */}
                <h3 className="text-2xl font-extrabold text-white">
                  {plan.name}
                </h3>
                <p
                  className={`mt-2 min-h-10 text-sm leading-relaxed ${
                    isBrand ? "text-white/80" : "text-text-muted"
                  }`}
                >
                  {plan.description}
                </p>

                {/* bloco de preço */}
                <div className="mt-6 border-t border-white/10 pt-6">
                  {hasPrice ? (
                    <>
                      <p
                        className={`text-xs line-through ${
                          billing.discount > 0
                            ? isBrand
                              ? "text-white/60"
                              : "text-text-muted"
                            : "invisible"
                        }`}
                      >
                        De {brl.format(fullYear)}
                      </p>
                      <div className="mt-1 flex items-baseline gap-1">
                        <span className="heading-tight text-4xl font-extrabold text-white">
                          {brl.format(monthlyNow)}
                        </span>
                        <span
                          className={`text-sm ${
                            isBrand ? "text-white/70" : "text-text-muted"
                          }`}
                        >
                          /mês
                        </span>
                      </div>
                      {billing.discount > 0 ? (
                        <span
                          className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${
                            isBrand
                              ? "bg-white/15 text-white/90"
                              : "border border-violet-400/30 bg-violet-500/10 text-violet-200"
                          }`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                          à vista · {brl.format(yearNow)}/ano · sem juros
                        </span>
                      ) : (
                        <span
                          className={`mt-3 inline-block text-[11px] font-semibold ${
                            isBrand ? "text-white/70" : "text-text-muted"
                          }`}
                        >
                          cobrança mensal · sem fidelidade
                        </span>
                      )}
                    </>
                  ) : (
                    <>
                      <p className="invisible text-xs">.</p>
                      <div className="mt-1">
                        <span className="heading-tight text-4xl font-extrabold text-white">
                          {plan.priceLabel}
                        </span>
                      </div>
                      <span
                        className={`mt-3 inline-block text-[11px] font-semibold ${
                          isBrand ? "text-white/70" : "text-text-muted"
                        }`}
                      >
                        proposta sob medida para a sua operação
                      </span>
                    </>
                  )}
                </div>

                {/* CTA */}
                <a
                  href="#"
                  className={`btn btn-md mt-6 w-full ${
                    isBrand
                      ? "btn-white"
                      : isPopular
                        ? "btn-brand"
                        : "btn-ghost"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight size={16} />
                </a>

                {/* features */}
                <p
                  className={`mt-7 text-xs font-bold uppercase tracking-widest ${
                    isBrand ? "text-white/70" : "text-white/50"
                  }`}
                >
                  {plans.featuresLabel}
                </p>
                <ul className="mt-3 flex-1">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex items-start gap-2.5 border-b py-3 text-sm last:border-b-0 ${
                        isBrand
                          ? "border-white/15 text-white/90"
                          : "border-white/5 text-white/75"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full ${
                          isBrand ? "bg-white/20" : "bg-violet-500/20"
                        }`}
                      >
                        <Check
                          size={10}
                          className={isBrand ? "text-white" : "text-violet-300"}
                        />
                      </span>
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
