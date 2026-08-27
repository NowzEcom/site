import { estrutura } from "@/data/content";
import Reveal from "../Reveal";

/* Seção 11 — o bloco conceitual: estrutura sim, complexidade não.
   Faixa escura de largura total. É o respiro da página: sem card,
   sem ilustração, sem CTA — só o argumento e três palavras.

   O selo aqui é a versão laranja do badge, que só aprova sobre
   superfície escura (texto tinta sobre laranja, 6,62:1). */
export default function Estrutura() {
  return (
    <section id="estrutura" className="section surface-dark overflow-hidden">
      <div className="wrap">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal from="left">
            <span className="badge badge-accent">{estrutura.badge}</span>
            <h2 className="section-title section-title--invert mt-7 max-w-[16ch] text-balance">
              {estrutura.title}
            </h2>
          </Reveal>

          <Reveal delay={0.12} from="right">
            <div className="space-y-5">
              {estrutura.paragraphs.map((p) => (
                <p
                  key={p}
                  className="max-w-[62ch] text-[17px] leading-[1.65] text-white/70"
                >
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px sm:mt-16 sm:grid-cols-3 sm:gap-8">
          {estrutura.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div className="border-t border-white/15 py-6 sm:pb-0 sm:pt-6">
                <h3 className="text-[17px] font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/65">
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
