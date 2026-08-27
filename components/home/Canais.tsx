import { canais } from "@/data/content";
import {
  GoogleMark,
  LojaMark,
  MetaMark,
  PinterestMark,
  TikTokMark,
  WhatsAppMark,
} from "../ChannelMarks";
import Badge from "../Badge";
import Reveal from "../Reveal";

const markByKey: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  store: LojaMark,
  google: GoogleMark,
  meta: MetaMark,
  pinterest: PinterestMark,
  tiktok: TikTokMark,
  whatsapp: WhatsAppMark,
};

/* Seção 7 — canais como infraestrutura, não como diferencial.
   Os seis canais aparecem na mesma fileira, do mesmo tamanho e com o
   mesmo tratamento: o WhatsApp é um deles, e a leitura visual precisa
   dizer isso antes do texto dizer.

   O trilho de luz corre sob a fileira no mesmo compasso de 5s do
   resto da página; os tiles usam .pulse-tile, que acende todos no
   impacto. As três keyframes de .channel-tile--1/2/3 assumem três
   itens em justify-around e não serviriam para seis. */
export default function Canais() {
  return (
    <section id="canais" className="section">
      <div className="wrap">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge>{canais.badge}</Badge>
          <h2 className="section-title mt-7 text-balance">{canais.title}</h2>
          <p className="section-sub mt-6">{canais.text}</p>
        </Reveal>

        <Reveal delay={0.12} className="mt-12 sm:mt-14">
          <div className="card-lux card-dark card-dots relative overflow-hidden px-5 py-10 sm:px-10 sm:py-12">
            {/* o trilho fica preso à fileira de tiles: com os pontos de
                apoio dentro do painel, um .line-track no painel inteiro
                cruzaria em 50% da altura nova — ou seja, em cima do
                filete divisor, e não dos ícones */}
            <div className="relative z-10">
              <div className="line-track hidden sm:block" aria-hidden>
                <div className="journey-light" />
              </div>

              <ul className="relative z-10 grid grid-cols-3 gap-y-8 sm:flex sm:items-center sm:justify-between">
                {canais.items.map((item) => {
                  const Mark = markByKey[item.mark];
                  return (
                    <li
                      key={item.label}
                      className="flex flex-col items-center gap-3"
                    >
                      <span className="icon-tile pulse-tile flex h-12 w-12 items-center justify-center">
                        <Mark size={20} />
                      </span>
                      <span className="text-center text-[13px] leading-tight text-white/75">
                        {item.label}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Os dois pontos de apoio moram DENTRO do painel.
                Soltos embaixo, ficavam órfãos entre o painel e a nota —
                e o painel, com 174px, era uma tira rasa demais perto
                dos outros blocos escuros da página. */}
            <div className="relative z-10 mt-10 grid grid-cols-1 gap-8 border-t border-white/12 pt-8 sm:mt-12 sm:grid-cols-2 sm:gap-12 sm:pt-10">
              {canais.points.map((point) => (
                <div key={point.title}>
                  <h3 className="text-[16px] font-semibold text-white">
                    {point.title}
                  </h3>
                  <p className="mt-2 max-w-[46ch] text-[15px] leading-relaxed text-white/65">
                    {point.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-8 text-[14px] leading-relaxed text-text-muted">
            {canais.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
