import Image from "next/image";
import {
  BarChart3,
  Boxes,
  Share2,
  ShoppingBag,
  Users,
} from "lucide-react";
import { plataforma } from "@/data/content";

const iconByKey: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  boxes: Boxes,
  "shopping-bag": ShoppingBag,
  users: Users,
  share: Share2,
  "bar-chart": BarChart3,
};

/* Diagrama da arquitetura: vitrine → Nowzecom → pilares da operação.

   É a mesma técnica do antigo card de integrações — luz correndo na
   linha, nó central com a marca, tiles acendendo no impacto do ciclo
   de 5s. Nada de estilo novo: card escuro, icon-tile, pulse-tile e
   line-track já existiam.

   No mobile a linha horizontal não faz sentido (as três colunas viram
   três blocos empilhados), então o trilho de luz só aparece no lg —
   o diagrama continua legível sem ele, e nada aqui depende de hover. */
export default function VizPlataforma() {
  return (
    <div className="card-lux card-dark card-dots relative overflow-hidden p-6 sm:p-8 lg:p-10">
      {/* Trilho de luz: vai da vitrine até o nó central e para ali.
          Se ele atravessasse o painel inteiro, o facho passaria por
          cima dos rótulos dos pilares e leria como um risco no texto.
          O wrapper absoluto é o bloco de contenção do .line-track. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-8 right-[42%] hidden lg:block"
      >
        <div className="line-track">
          <div className="journey-light" />
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.2fr)] lg:gap-10">
        {/* vitrine */}
        <div>
          <p className="text-[12px] font-medium uppercase tracking-widest text-white/50">
            {plataforma.vitrineLabel}
          </p>
          <div className="mt-3 rounded-card border border-white/15 bg-white/[0.06] p-4">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
            </div>
            <span className="mt-3 block h-1.5 w-20 rounded-full bg-white/25" />
            <div className="mt-3 grid grid-cols-3 gap-2">
              <span className="aspect-square rounded-control bg-white/10" />
              <span className="aspect-square rounded-control bg-white/10" />
              <span className="aspect-square rounded-control bg-white/10" />
            </div>
          </div>
          <p className="mt-3 text-[13px] leading-relaxed text-white/55">
            {plataforma.vitrineText}
          </p>
        </div>

        {/* nó central com a marca */}
        <div className="flex flex-col items-center">
          <span className="relative flex h-[92px] w-[92px] items-center justify-center rounded-full">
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
          <p className="mt-1 text-[13px] font-medium text-white">
            {plataforma.baseLabel}
          </p>
          <p className="mt-1 max-w-[210px] text-center text-[13px] leading-relaxed text-white/55">
            {plataforma.baseText}
          </p>
        </div>

        {/* pilares da operação */}
        <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
          {plataforma.nodes.map((node) => {
            const Icon = iconByKey[node.icon];
            return (
              <li
                key={node.label}
                className="flex items-center gap-3 rounded-control border border-white/12 bg-white/[0.04] px-3.5 py-2.5"
              >
                <span className="icon-tile pulse-tile flex h-8 w-8 shrink-0 items-center justify-center">
                  <Icon size={15} />
                </span>
                <span className="text-[14px] text-white">{node.label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
