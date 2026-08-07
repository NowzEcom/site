import Image from "next/image";
import {
  BadgePercent,
  CreditCard,
  MessageCircle,
  ShoppingBag,
  ShoppingCart,
  Truck,
} from "lucide-react";
import { features, featuresIntro } from "@/data/content";
import { GoogleMark, MetaMark, TikTokMark } from "./ChannelMarks";
import Badge from "./Badge";
import Reveal from "./Reveal";

/* ilustração: integrações e API — árvore de conexões saindo de um nó raiz.
   Traçado em SVG para as curvas ficarem contínuas; a branch do meio
   recebe o acento e pulsa junto com o resto da página. */
function VizApi() {
  return (
    <div className="relative flex h-full items-center justify-center overflow-hidden">
      {/* mesma luz das outras ilustrações, correndo sobre o tronco */}
      <div className="line-track" aria-hidden>
        <div className="journey-light" />
      </div>
      <svg
        viewBox="0 0 300 170"
        className="h-full w-full"
        fill="none"
        aria-hidden
      >
        {/* tronco */}
        <path
          d="M52 85 H104"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.5"
        />
        {/* três branches curvando para os endpoints */}
        <path
          d="M104 85 C136 85 136 30 168 30 H214"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.5"
        />
        <path
          d="M104 85 H214"
          stroke="#FF6B2C"
          strokeWidth="1.8"
        />
        <path
          d="M104 85 C136 85 136 140 168 140 H214"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.5"
        />

        {/* nó raiz */}
        <rect
          x="26"
          y="71"
          width="28"
          height="28"
          rx="8"
          fill="#FF6B2C"
          className="svg-pulse"
        />
        <path
          d="M35 80 h10 M35 85 h10 M35 90 h6"
          stroke="#14110F"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* junção */}
        <circle cx="104" cy="85" r="4" fill="#FF6B2C" className="svg-pulse" />

        {/* endpoints */}
        {[30, 85, 140].map((cy, i) => {
          const destaque = i === 1;
          return (
            <g key={cy}>
              {/* fill e stroke separados: com currentColor nos dois,
                  text-transparent apagava a borda junto com o fundo */}
              <rect
                x="214"
                y={cy - 13}
                width="52"
                height="26"
                rx="7"
                fill={destaque ? "#FF6B2C" : "none"}
                stroke={destaque ? "none" : "rgba(255,255,255,0.28)"}
                strokeWidth="1.2"
                className={destaque ? "svg-pulse" : undefined}
              />
              <path
                d={`M226 ${cy} h28`}
                stroke={destaque ? "#14110F" : "rgba(255,255,255,0.4)"}
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ilustração: canais — Google, Meta e TikTok sobre a linha de luz.
   Cada marca pisca laranja quando a luz passa por ela (blink-accent),
   no mesmo ciclo de 5s da luz. */
function VizCanais() {
  const marks = [GoogleMark, MetaMark, TikTokMark];
  return (
    <div className="relative flex h-full items-center justify-center overflow-hidden">
      {/* sem linha-base: só o rastro laranja deve aparecer */}
      <div className="line-track" aria-hidden>
        <div className="journey-light" />
      </div>

      <div className="relative z-10 flex w-full items-center justify-around px-10">
        {marks.map((Mark, i) => (
          <span
            key={i}
            className={`channel-tile channel-tile--${i + 1} flex h-12 w-12 items-center justify-center`}
          >
            <Mark size={22} />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ilustração: integrações — apps conectados por luz correndo na linha
   até o nó central com a marca (técnica da referência) */
function VizIntegracoes() {
  return (
    <div className="relative flex h-full items-center justify-center overflow-hidden">
      {/* sem linha-base: só o rastro laranja deve aparecer */}
      {/* luz correndo dentro da linha + camada de brilho */}
      <div className="line-track" aria-hidden>
        <div className="line-light-l" />
        <div className="line-light-r" />
      </div>
      <div className="line-track line-track--glow" aria-hidden>
        <div className="line-light-l" />
        <div className="line-light-r" />
      </div>

      {/* apps orbitando a linha — clareiam quando a luz chega */}
      <span className="orbit-hit absolute left-[12%] top-[22%]">
        <span className="icon-tile pulse-tile float-b flex h-9 w-9 -rotate-6 items-center justify-center" style={{ backgroundImage: "none" }}>
          <ShoppingBag size={15} className="text-white" />
        </span>
      </span>
      <span className="orbit-hit absolute bottom-[20%] left-[24%]">
        <span className="icon-tile pulse-tile float-a flex h-8 w-8 rotate-3 items-center justify-center" style={{ backgroundImage: "none" }}>
          <MessageCircle size={13} className="text-white" />
        </span>
      </span>
      <span className="orbit-hit absolute right-[12%] top-[24%]">
        <span className="icon-tile pulse-tile float-a flex h-9 w-9 rotate-6 items-center justify-center" style={{ backgroundImage: "none" }}>
          <CreditCard size={15} className="text-white" />
        </span>
      </span>
      <span className="orbit-hit absolute bottom-[18%] right-[22%]">
        <span className="icon-tile pulse-tile float-b flex h-8 w-8 -rotate-3 items-center justify-center" style={{ backgroundImage: "none" }}>
          <Truck size={13} className="text-white" />
        </span>
      </span>

      {/* nó central com a marca + ondas de choque no impacto */}
      {/* nó sem preenchimento: a luz atravessa e só o clarão marca o impacto */}
      <span className="relative z-10 flex h-[92px] w-[92px] items-center justify-center rounded-full">
        <span className="node-halo" aria-hidden />
        <span className="node-flare" aria-hidden />
        <span className="node-ring" aria-hidden />
        <span className="logo-swap h-11 w-11">
          <Image
            src="/brand/nowzecom-icon.svg"
            alt=""
            width={512}
            height={512}
            unoptimized
            className="h-11 w-11 rounded-control"
          />
          <Image
            src="/brand/nowzecom-icon-coral.svg"
            alt=""
            width={512}
            height={512}
            unoptimized
            className="logo-swap-coral h-11 w-11 rounded-control"
          />
        </span>
      </span>
    </div>
  );
}

/* ilustração: automação — a jornada de compra dispara ações sozinha:
   a luz percorre carrinho → cupom → mensagem, acendendo cada etapa,
   e no destino o disparo pipoca um cupom (técnica do nó de integrações) */
function VizAutomacao() {
  return (
    <div className="relative flex h-full items-center justify-center overflow-hidden">
      {/* sem linha-base: só o rastro laranja deve aparecer */}
      <div className="line-track" aria-hidden>
        <div className="journey-light" />
      </div>
      <div className="line-track line-track--glow" aria-hidden>
        <div className="journey-light" />
      </div>

      <div className="relative z-10 flex w-full items-center justify-between px-10">
        <div className="flex flex-col items-center gap-2">
          <span
            className="stage-hit--1 icon-tile flex h-11 w-11 -rotate-6 items-center justify-center"
            style={{ backgroundImage: "none" }}
          >
            <ShoppingCart size={17} className="text-white" />
          </span>
          <span className="text-[10px] font-bold tracking-wide text-text-muted">
            carrinho
          </span>
        </div>

        <div className="flex flex-col items-center gap-2">
          <span
            className="stage-hit--2 icon-tile flex h-11 w-11 rotate-3 items-center justify-center"
            style={{ backgroundImage: "none" }}
          >
            <BadgePercent size={17} className="text-white" />
          </span>
          <span className="text-[10px] font-bold tracking-wide text-text-muted">
            cupom
          </span>
        </div>

        <div className="flex flex-col items-center gap-2">
          <span className="relative">
            <span className="node-ripple" aria-hidden />
            <span className="node-ripple node-ripple--2" aria-hidden />
            <span
              className="stage-hit--3 icon-tile relative z-10 flex h-12 w-12 rotate-6 items-center justify-center"
              style={{ backgroundImage: "none" }}
            >
              <MessageCircle size={18} className="text-white" />
            </span>
            <span className="coupon-pop absolute -top-8 left-1/2 z-20 whitespace-nowrap rounded-control bg-accent px-2.5 py-1 text-[10px] font-semibold tracking-wide text-ink ">
              -10% OFF
            </span>
          </span>
          <span className="text-[10px] font-bold tracking-wide text-text-muted">
            disparo
          </span>
        </div>
      </div>
    </div>
  );
}

/* ilustração: checkout — tiles glossy flutuando lado a lado */
function VizCheckout() {
  return (
    <div className="relative flex h-full items-center justify-center gap-7">
      <div
        aria-hidden
        className="breathe-glow absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink/5 blur-[38px]"
      />
      <span className="icon-tile float-a relative z-10 flex h-16 w-16 -rotate-6 items-center justify-center">
        <ShoppingCart size={26} className="text-white" />
      </span>
      <span
        className="icon-tile float-b relative z-10 flex h-14 w-14 translate-y-3 rotate-6 items-center justify-center"
        style={{ backgroundImage: "none" }}
      >
        <MessageCircle size={22} className="text-white" />
      </span>
    </div>
  );
}

/* ilustração: estoque — colunas kanban varridas por luz */
function VizEstoque() {
  const cols = [
    [44, 26, 34],
    [30, 48, 24],
    [38, 28, 42],
  ];
  return (
    <div className="relative flex h-full items-center justify-center gap-3 px-12">
      <div className="lupa-beam" aria-hidden />
      {cols.map((col, i) => (
        <div key={i} className="flex w-full max-w-20 flex-col gap-1.5">
          <div className="h-1 w-7 rounded-full bg-surface" />
          {col.map((h, j) => (
            <div
              key={j}
              className="w-full rounded border border-border bg-surface"
              style={{ height: `${h}px` }}
            />
          ))}
        </div>
      ))}
      {/* card atravessando o quadro, como na referência */}
      <div className="drift-card absolute left-1/2 top-1/2 z-10 -ml-10 -mt-6 w-20 rounded-control border border-border bg-surface p-1.5 ">
        <div className="h-1 w-8 rounded-full bg-accent" />
        <div className="mt-1 h-1 w-12 rounded-full bg-surface" />
        <div className="mt-1 h-1 w-6 rounded-full bg-surface" />
      </div>
    </div>
  );
}

const vizByIcon: Record<string, React.ComponentType> = {
  sparkles: VizApi,
  "bar-chart": VizCanais,
  plug: VizIntegracoes,
  megaphone: VizAutomacao,
  "shopping-cart": VizCheckout,
  boxes: VizEstoque,
};

export default function Features() {
  return (
    <section id="recursos" className="section">
      <div className="wrap">
        <Reveal className="text-center">
          <Badge>{featuresIntro.badge}</Badge>
          <h2 className="section-title mx-auto mt-7 max-w-3xl">
            {featuresIntro.titleLine1}
            <br />
            <span className="gradient-text">{featuresIntro.titleLine2}</span>
          </h2>
          <p className="section-sub mx-auto mt-6 max-w-2xl">
            {featuresIntro.paragraph}
          </p>
        </Reveal>

        <div className="mt-24 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => {
            const Viz = vizByIcon[feature.icon];
            /* xadrez: as posições pares do grid ficam escuras */
            const isDark = i % 2 === 1;
            return (
              <Reveal
                key={feature.title}
                delay={0.08 * i}
                from={i % 3 === 0 ? "left" : i % 3 === 2 ? "right" : "up"}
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
                      {feature.title}
                    </h3>
                    <p
                      className={`mt-2 text-[15px] font-light leading-relaxed ${
                        isDark ? "text-white/65" : "text-text-muted"
                      }`}
                    >
                      {feature.description}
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
