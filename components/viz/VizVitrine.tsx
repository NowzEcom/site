import { Search, ShoppingBag } from "lucide-react";
import { storefront } from "@/data/content";

/* Ilustração: a vitrine pública.
   Mesma moldura de navegador do painel (barra de 36px, três círculos,
   borda de 1px) — o par vitrine/painel precisa parecer o mesmo produto.

   Não há preço, número nem nome de marca aqui: os blocos são chapados
   de propósito, para mostrar ESTRUTURA de vitrine sem inventar uma
   loja que não existe. */
export default function VizVitrine() {
  return (
    <div
      role="img"
      aria-label="Ilustração de uma vitrine da Nowzecom: cabeçalho com logo e menu, faixa de destaque e grade de produtos."
      className="relative overflow-hidden rounded-card border border-border bg-surface"
    >
      {/* barra de janela */}
      <div className="flex h-9 items-center gap-2 border-b border-border px-4">
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="ml-3 text-[11px] text-faint">sualoja.com.br</span>
        {/* etiqueta na barra da janela: é ilustração, não captura de
            uma loja real. Fora da barra ela colidia com o menu. */}
        <span className="ml-auto rounded-control border border-border px-2 py-0.5 text-[10px] uppercase tracking-widest text-text-muted">
          {storefront.demoLabel}
        </span>
      </div>

      {/* cabeçalho da loja */}
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="icon-tile flex h-6 w-6 items-center justify-center">
            <span className="h-2 w-2 rounded-full bg-accent" />
          </span>
          <span className="h-2 w-16 rounded-full bg-ink/15" />
        </div>
        <div className="hidden items-center gap-4 sm:flex">
          <span className="h-1.5 w-10 rounded-full bg-ink/10" />
          <span className="h-1.5 w-12 rounded-full bg-ink/10" />
          <span className="h-1.5 w-8 rounded-full bg-ink/10" />
        </div>
        <div className="flex items-center gap-3 text-faint">
          <Search size={13} strokeWidth={1.75} />
          <ShoppingBag size={13} strokeWidth={1.75} />
        </div>
      </div>

      <div className="bg-bg p-4">
        {/* faixa de destaque */}
        <div className="rounded-control border border-border bg-surface p-4">
          <span className="block h-2 w-28 rounded-full bg-ink/20" />
          <span className="mt-2 block h-1.5 w-40 rounded-full bg-ink/10" />
          <span className="mt-3 block h-6 w-24 rounded-control bg-ink" />
        </div>

        {/* grade de produtos */}
        <div className="mt-3 grid grid-cols-3 gap-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="overflow-hidden rounded-control border border-border bg-surface"
            >
              <div className="aspect-[4/3] bg-ink/[0.06]" />
              <div className="p-2.5">
                <span className="block h-1.5 w-full rounded-full bg-ink/12" />
                <span className="mt-1.5 block h-1.5 w-8 rounded-full bg-ink/20" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
