import { operacao } from "@/data/content";
import Badge from "../Badge";
import Reveal from "../Reveal";
import { vizPorChave } from "../viz/VizOperacao";

/* Seção 4 — o backoffice.

   Quatro cards em 2×2, no mesmo formato dos cards da LP em produção:
   faixa de ilustração no topo, texto embaixo. Aqui a ilustração é a
   própria interface — fila de pedidos, base de clientes, grade de
   produtos, colunas de estoque.

   Por que 2×2 e não os quatro em linha: com 1120px de container, uma
   fileira de quatro dá 262px por card, estreito demais para caber uma
   mini-UI legível. Em 2×2 cada card tem ~545px e a ilustração
   respira. De quebra, some a leitura de "grade infinita de features".

   O xadrez é (linha + coluna) ímpar — em 2×2, os índices 1 e 2. Com
   `i % 2` as duas colunas ficariam uniformes e o efeito sumiria. */
export default function Operacao() {
  return (
    <section id="operacao" className="section section-alt">
      <div className="wrap">
        <Reveal className="max-w-2xl">
          <Badge>{operacao.badge}</Badge>
          <h2 className="section-title mt-7 text-balance">{operacao.title}</h2>
          <p className="section-sub mt-6">{operacao.subtitle}</p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2">
          {operacao.items.map((item, i) => {
            const Viz = vizPorChave[item.viz];
            const isDark = i === 1 || i === 2;
            return (
              <Reveal
                key={item.title}
                delay={i * 0.07}
                from={i % 2 === 0 ? "left" : "right"}
              >
                <div
                  className={`card-lux flex h-full flex-col overflow-hidden ${
                    isDark ? "card-dark card-dots" : ""
                  }`}
                >
                  <div className="h-[190px] shrink-0 overflow-hidden">
                    {Viz && <Viz />}
                  </div>
                  <div className="flex flex-1 flex-col justify-end p-6 pt-2">
                    <h3
                      className={`text-[1.3rem] font-semibold leading-snug ${
                        isDark ? "text-white" : "text-ink"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-2 text-[15px] leading-relaxed ${
                        isDark ? "text-white/65" : "text-text-muted"
                      }`}
                    >
                      {item.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
