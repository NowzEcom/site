import { tese } from "@/data/content";
import Badge from "../Badge";
import Reveal from "../Reveal";

/* Seção 2 — a tese, logo depois do hero.
   Layout editorial em duas colunas: o título segura a esquerda e o
   argumento corre na direita. Abaixo, os três conceitos em um bloco
   único — ver o comentário sobre a tríade mais adiante. */
export default function Tese() {
  return (
    <section id="tese" className="section section-alt">
      <div className="wrap">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <Reveal from="left">
            <Badge>{tese.badge}</Badge>
            <h2 className="section-title mt-7 max-w-[15ch] text-balance">
              {tese.title}
            </h2>
          </Reveal>

          <Reveal delay={0.12} from="right">
            <div className="space-y-5">
              {tese.paragraphs.map((p) => (
                <p key={p} className="section-sub max-w-[62ch]">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
        </div>

        {/* A tríade era uma fileira de três colunas "título + frase" —
            o mesmo desenho de outras seis seções. Vira um bloco único,
            em coluna, com o conceito e a explicação na mesma linha: o
            olho lê como um argumento encadeado, não como prateleira. */}
        <div className="mt-14 overflow-hidden rounded-card border border-border bg-surface sm:mt-16">
          {tese.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div
                className={`flex flex-col gap-1 px-6 py-5 sm:flex-row sm:items-baseline sm:gap-4 sm:px-8 sm:py-6 ${
                  i > 0 ? "border-t border-border" : ""
                }`}
              >
                <h3 className="shrink-0 text-[16px] font-semibold text-ink sm:w-[210px]">
                  {item.title}
                </h3>
                <p className="max-w-[62ch] text-[15px] leading-relaxed text-text-muted">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
