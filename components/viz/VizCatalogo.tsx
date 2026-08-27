import { Check, X } from "lucide-react";
import { catalogo } from "@/data/content";

const p = catalogo.demoProduct;

/* Ilustração: a estrutura de um produto com variações.
   Mostra o caminho opção → combinação → variante, que é onde um
   catálogo real fica complicado. Sem preço e sem quantidade: o que
   está sendo demonstrado é a estrutura, não um número. */
export default function VizCatalogo() {
  return (
    <div
      role="img"
      aria-label="Ilustração do cadastro de um produto com opções de tamanho e cor e a lista de variantes geradas pela combinação delas."
      className="card-lux overflow-hidden"
    >
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <div className="flex items-center gap-3">
          <span className="h-8 w-8 rounded-control bg-ink/[0.07]" />
          <span className="text-sm font-medium text-ink">{p.name}</span>
        </div>
        <span className="badge">{catalogo.demoLabel}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2">
        {/* opções */}
        <div className="border-b border-border p-5 sm:border-b-0 sm:border-r">
          <p className="text-[12px] font-medium uppercase tracking-widest text-faint">
            {p.optionLabel}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {p.options.map((op, i) => (
              <span
                key={op}
                className={`flex h-8 min-w-8 items-center justify-center rounded-control border px-2.5 text-[13px] ${
                  i === 1
                    ? "border-ink bg-ink text-white"
                    : "border-border text-text-muted"
                }`}
              >
                {op}
              </span>
            ))}
          </div>

          <p className="mt-6 text-[12px] font-medium uppercase tracking-widest text-faint">
            {p.colorLabel}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {p.colors.map((cor, i) => (
              <span
                key={cor}
                className={`flex h-8 items-center rounded-control border px-3 text-[13px] ${
                  i === 1
                    ? "border-ink bg-ink text-white"
                    : "border-border text-text-muted"
                }`}
              >
                {cor}
              </span>
            ))}
          </div>
        </div>

        {/* variantes geradas pela combinação */}
        <div className="p-5">
          <p className="text-[12px] font-medium uppercase tracking-widest text-faint">
            {p.variantsLabel}
          </p>
          <ul className="mt-3 space-y-2">
            {p.variants.map((v) => {
              const disponivel = v.stock !== "sem estoque";
              return (
                <li
                  key={v.name}
                  className="flex items-center justify-between gap-3 rounded-control border border-border px-3 py-2"
                >
                  <span className="text-[13px] text-ink">{v.name}</span>
                  <span
                    className={`flex items-center gap-1.5 text-[12px] ${
                      disponivel ? "text-text-muted" : "text-faint"
                    }`}
                  >
                    {disponivel ? (
                      <Check size={12} strokeWidth={2.25} />
                    ) : (
                      <X size={12} strokeWidth={2.25} />
                    )}
                    {v.stock}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* rodapé de especificação: os quatro pontos que antes eram uma
          fileira solta abaixo da maquete. Aqui eles pertencem à ficha
          do produto que a seção está mostrando. */}
      <dl className="grid grid-cols-1 border-t border-border sm:grid-cols-2 lg:grid-cols-4">
        {catalogo.items.map((item, i) => (
          <div
            key={item.title}
            className={`border-border p-5 ${
              i > 0 ? "border-t sm:border-t-0 sm:border-l" : ""
            } ${i === 2 ? "sm:border-t lg:border-t-0" : ""} ${
              i === 1 ? "sm:border-l" : ""
            }`}
          >
            <dt className="text-[12px] font-medium uppercase tracking-widest text-faint">
              {item.title}
            </dt>
            <dd className="mt-2 text-[14px] leading-relaxed text-text-muted">
              {item.text}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
