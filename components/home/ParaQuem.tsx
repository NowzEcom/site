import { paraQuem } from "@/data/content";
import Badge from "../Badge";
import Reveal from "../Reveal";

/* Seção 10 — para quem é.
   Cinco perfis de operação, não uma prateleira de nichos. O primeiro
   card ocupa duas colunas no desktop para o bloco não virar uma
   grade regular de cinco caixas iguais. */
export default function ParaQuem() {
  return (
    <section id="para-quem" className="section">
      <div className="wrap">
        <Reveal className="max-w-2xl">
          <Badge>{paraQuem.badge}</Badge>
          <h2 className="section-title mt-7 text-balance">{paraQuem.title}</h2>
          <p className="section-sub mt-6">{paraQuem.subtitle}</p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {paraQuem.items.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 0.07}
              className={i === 0 ? "lg:col-span-2" : undefined}
              from={i % 3 === 0 ? "left" : i % 3 === 2 ? "right" : "up"}
            >
              <div
                /* o destaque ocupa duas colunas e ficava achatado
                   (709x167): padding maior e texto um ponto acima
                   devolvem proporção ao card largo */
                className={`card-lux flex h-full flex-col justify-center p-7 ${
                  i === 0 ? "card-dark card-dots sm:p-9" : ""
                }`}
              >
                <h3
                  className={`font-semibold ${
                    i === 0 ? "text-[1.3rem] text-white" : "text-[1.15rem] text-ink"
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-2 max-w-[52ch] leading-relaxed ${
                    i === 0
                      ? "text-[16px] text-white/65"
                      : "text-[15px] text-text-muted"
                  }`}
                >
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
