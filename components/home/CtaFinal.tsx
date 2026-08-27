import { ArrowRight, CalendarDays } from "lucide-react";
import { ctaFinal } from "@/data/content";
import Reveal from "../Reveal";

/* Fechamento institucional.
   Painel de marca dentro de seção clara — o mesmo bloco que a página
   de planos usa para fechar. Não vira faixa escura de largura total
   porque o rodapé, logo abaixo, já é uma: duas chapas pretas coladas
   apagariam o corte entre a página e o rodapé.

   A faixa é branca (.section-alt) e não creme: a FAQ acima já é creme,
   e sem a troca de cor os 96px de padding de cada uma somavam 192px de
   fundo chapado entre a última pergunta e o card — a única emenda da
   página onde duas seções da mesma cor se encostavam. */
export default function CtaFinal() {
  return (
    <section className="section section-alt">
      <div className="wrap">
        <Reveal>
          <div className="card-brand flex flex-col items-center gap-6 px-6 py-12 text-center sm:px-12 sm:py-16">
            <h2 className="heading-tight max-w-3xl text-balance text-[26px] font-semibold leading-[1.15] text-white sm:text-[36px]">
              {ctaFinal.title}
            </h2>
            <p className="max-w-xl text-[16px] leading-relaxed text-white/65">
              {ctaFinal.subtitle}
            </p>
            <div className="mt-2 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
              {/* sobre o preto a laranja tem contraste de sobra e pode
                  liderar — é uma das cinco situações em que ela encosta */}
              <a
                href={ctaFinal.ctaPrimaryHref}
                className="btn btn-lg btn-accent"
              >
                {ctaFinal.ctaPrimary}
                <ArrowRight size={18} strokeWidth={1.75} />
              </a>
              <a
                href={ctaFinal.ctaSecondaryHref}
                className="btn btn-lg btn-glass"
              >
                <CalendarDays size={17} strokeWidth={1.75} />
                {ctaFinal.ctaSecondary}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
