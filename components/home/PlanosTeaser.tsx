import { ArrowRight } from "lucide-react";
import { planosTeaser, plans } from "@/data/content";
import Badge from "../Badge";
import Reveal from "../Reveal";

/* Seção 13 — prévia dos planos.
   Sem preço aqui de propósito: a página inteira fala de estágio da
   operação, e o preço tem página própria, onde o seletor de ciclo
   muda o número. O que esta seção comunica é a progressão de
   capacidade — nome, para quem é, e um passo à frente.

   Nomes e descrições vêm de `plans.items`, a mesma fonte da página
   de planos: nenhum plano é inventado aqui. */
export default function PlanosTeaser() {
  return (
    <section id="planos" className="section section-alt">
      <div className="wrap">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-end lg:gap-16">
          <Reveal from="left">
            <Badge>{planosTeaser.badge}</Badge>
            <h2 className="section-title mt-7 text-balance">
              {planosTeaser.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1} from="right">
            <p className="section-sub max-w-[60ch]">{planosTeaser.text}</p>
          </Reveal>
        </div>

        {/* escada de planos: no desktop cada degrau é uma coluna, e a
            numeração dá a leitura de progressão que o preço daria */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {plans.items.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.07}>
              <div className="card-lux flex h-full flex-col p-6">
                <span className="font-mono text-xs font-bold tracking-wider text-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-[1.15rem] font-semibold text-ink">
                  {plan.name}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-text-muted">
                  {plan.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={0.2}
          className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="max-w-[52ch] text-[14px] leading-relaxed text-text-muted">
            {planosTeaser.note}
          </p>
          <a
            href={planosTeaser.ctaHref}
            className="btn btn-md btn-primary w-full shrink-0 sm:w-auto"
          >
            {planosTeaser.ctaLabel}
            <ArrowRight size={16} strokeWidth={1.75} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
