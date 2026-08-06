import Image from "next/image";
import {
  BadgePercent,
  CreditCard,
  MessageCircle,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Truck,
} from "lucide-react";
import { features, featuresIntro } from "@/data/content";
import Badge from "./Badge";
import Reveal from "./Reveal";

/* ilustração: IA — estrela com flicker sobre linha de luz */
function VizIa() {
  return (
    <div className="relative flex h-full items-center justify-center">
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-px w-4/5 -translate-x-1/2 bg-gradient-to-r from-transparent via-violet-400/70 to-transparent"
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[3px] w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent blur-[5px]"
      />
      <span className="flicker relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0A0A1E] ring-1 ring-violet-500/40 shadow-[0_0_30px_rgba(130,73,252,0.35)]">
        <Sparkles size={28} className="text-violet-300" />
      </span>
    </div>
  );
}

/* ilustração: BI — barras ancoradas na base com glow respirando */
function VizBi() {
  const bars = [52, 78, 62, 98, 82, 120, 104, 142];
  return (
    <div className="relative flex h-full items-end justify-center gap-2 px-12">
      <div
        aria-hidden
        className="breathe-glow absolute left-1/2 top-1/4 h-32 w-32 -translate-x-1/2 rounded-full bg-[#8249FC] blur-[38px]"
      />
      {bars.map((h, i) => (
        <div
          key={i}
          className={`w-full max-w-7 rounded-t ${
            i === bars.length - 1
              ? "bg-gradient-to-t from-blue-600 to-violet-500 shadow-[0_0_18px_rgba(82,120,255,0.5)]"
              : "bg-white/10"
          }`}
          style={{ height: `${h}px` }}
        />
      ))}
    </div>
  );
}

/* ilustração: integrações — apps conectados por luz correndo na linha
   até o nó central com a marca (técnica da referência) */
function VizIntegracoes() {
  return (
    <div className="relative flex h-full items-center justify-center overflow-hidden">
      {/* linha base */}
      <div
        aria-hidden
        className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-white/12 to-transparent"
      />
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
        <span className="icon-tile float-b flex h-9 w-9 -rotate-6 items-center justify-center" style={{ backgroundImage: "linear-gradient(145deg,#fbbf24,#d97706)" }}>
          <ShoppingBag size={15} className="text-white" />
        </span>
      </span>
      <span className="orbit-hit absolute bottom-[20%] left-[24%]">
        <span className="icon-tile float-a flex h-8 w-8 rotate-3 items-center justify-center" style={{ backgroundImage: "linear-gradient(145deg,#22c55e,#15803d)" }}>
          <MessageCircle size={13} className="text-white" />
        </span>
      </span>
      <span className="orbit-hit absolute right-[12%] top-[24%]">
        <span className="icon-tile float-a flex h-9 w-9 rotate-6 items-center justify-center" style={{ backgroundImage: "linear-gradient(145deg,#2dd4bf,#0d9488)" }}>
          <CreditCard size={15} className="text-white" />
        </span>
      </span>
      <span className="orbit-hit absolute bottom-[18%] right-[22%]">
        <span className="icon-tile float-b flex h-8 w-8 -rotate-3 items-center justify-center" style={{ backgroundImage: "linear-gradient(145deg,#f472b6,#db2777)" }}>
          <Truck size={13} className="text-white" />
        </span>
      </span>

      {/* nó central com a marca + ondas de choque no impacto */}
      <span className="node-glow relative z-10 flex h-[92px] w-[92px] items-center justify-center rounded-full border border-[#65A8FF]/40 bg-[#13132B] backdrop-blur">
        <span className="node-ripple" aria-hidden />
        <span className="node-ripple node-ripple--2" aria-hidden />
        <Image
          src="/brand/favicon.png"
          alt=""
          width={119}
          height={105}
          className="node-logo h-9 w-auto"
        />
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
      <div
        aria-hidden
        className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-white/12 to-transparent"
      />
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
            style={{ backgroundImage: "linear-gradient(145deg,#fbbf24,#d97706)" }}
          >
            <ShoppingCart size={17} className="text-white" />
          </span>
          <span className="text-[10px] font-bold tracking-wide text-white/40">
            carrinho
          </span>
        </div>

        <div className="flex flex-col items-center gap-2">
          <span
            className="stage-hit--2 icon-tile flex h-11 w-11 rotate-3 items-center justify-center"
            style={{ backgroundImage: "linear-gradient(145deg,#8b5cf6,#6d28d9)" }}
          >
            <BadgePercent size={17} className="text-white" />
          </span>
          <span className="text-[10px] font-bold tracking-wide text-white/40">
            cupom
          </span>
        </div>

        <div className="flex flex-col items-center gap-2">
          <span className="relative">
            <span className="node-ripple" aria-hidden />
            <span className="node-ripple node-ripple--2" aria-hidden />
            <span
              className="stage-hit--3 icon-tile relative z-10 flex h-12 w-12 rotate-6 items-center justify-center"
              style={{ backgroundImage: "linear-gradient(145deg,#22c55e,#15803d)" }}
            >
              <MessageCircle size={18} className="text-white" />
            </span>
            <span className="coupon-pop absolute -top-8 left-1/2 z-20 whitespace-nowrap rounded-full border border-emerald-400/50 bg-[#0c1f16] px-2.5 py-1 text-[10px] font-black tracking-wide text-emerald-300 shadow-[0_0_16px_rgba(52,211,153,0.45)]">
              -10% OFF
            </span>
          </span>
          <span className="text-[10px] font-bold tracking-wide text-white/40">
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
        className="breathe-glow absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3183FF] blur-[38px]"
      />
      <span className="icon-tile float-a relative z-10 flex h-16 w-16 -rotate-6 items-center justify-center">
        <ShoppingCart size={26} className="text-white" />
      </span>
      <span
        className="icon-tile float-b relative z-10 flex h-14 w-14 translate-y-3 rotate-6 items-center justify-center"
        style={{ backgroundImage: "linear-gradient(145deg,#22c55e,#0d9488)" }}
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
          <div className="h-1 w-7 rounded-full bg-white/15" />
          {col.map((h, j) => (
            <div
              key={j}
              className="w-full rounded border border-white/6 bg-white/5"
              style={{ height: `${h}px` }}
            />
          ))}
        </div>
      ))}
      {/* card atravessando o quadro, como na referência */}
      <div className="drift-card absolute left-1/2 top-1/2 z-10 -ml-10 -mt-6 w-20 rounded-md border border-violet-400/40 bg-[#1A1440] p-1.5 shadow-[0_10px_28px_rgba(0,0,0,0.7),0_0_18px_rgba(130,73,252,0.35)]">
        <div className="h-1 w-8 rounded-full bg-violet-400/70" />
        <div className="mt-1 h-1 w-12 rounded-full bg-white/25" />
        <div className="mt-1 h-1 w-6 rounded-full bg-white/15" />
      </div>
    </div>
  );
}

const vizByIcon: Record<string, React.ComponentType> = {
  sparkles: VizIa,
  "bar-chart": VizBi,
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
            return (
              <Reveal key={feature.title} delay={0.12 * i}>
                <div className="card-lux flex h-full flex-col overflow-hidden">
                  <div className="h-[190px] shrink-0 overflow-hidden">
                    {Viz && <Viz />}
                  </div>
                  <div className="flex flex-1 flex-col justify-end p-6 pt-2">
                    <h3 className="text-[1.3rem] font-black leading-snug text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-[15px] font-light leading-relaxed text-white/70">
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
