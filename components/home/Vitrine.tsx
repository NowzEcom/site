import { storefront } from "@/data/content";
import Badge from "../Badge";
import Reveal from "../Reveal";
import VizVitrine from "../viz/VizVitrine";

/* Seção 5 — storefront.

   Antes: título, parágrafo e quatro pares "subtítulo + frase" numa
   grade de duas colunas, com a maquete ao lado sem relação nenhuma
   com o texto. Era o mesmo esqueleto de outras seis seções.

   Agora os quatro pontos são anotações da própria vitrine: cada um
   aponta para o lugar da interface onde aquilo acontece — o logo, a
   barra de endereço, a grade de produtos, a moldura inteira. O texto
   deixa de ser legenda e passa a ser leitura do desenho.

   O desktop é uma grade de três colunas (etiquetas · maquete ·
   etiquetas), não posicionamento absoluto: com `left-full` as
   etiquetas da direita passavam de 1120px e o `overflow-x: hidden` do
   body cortava a última palavra de cada frase, silenciosamente.

   Abaixo do lg as anotações viram uma lista numerada sob a imagem, com
   os mesmos números dos marcadores. A âncora continua espacial, e nada
   depende de hover para ser entendido. */

/* posição de cada marcador sobre a maquete. Percentuais, para
   acompanharem o redimensionamento da moldura. */
const ancoras = [
  { top: "23%", left: "7%" }, // logo da loja
  { top: "7%", left: "62%" }, // barra de endereço
  { top: "76%", left: "16%" }, // grade de produtos
  { top: "60%", left: "89%" }, // moldura, ligando com a operação
] as const;

function Marcador({ n }: { n: number }) {
  return (
    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-[11px] font-semibold tabular-nums text-white">
      {n}
    </span>
  );
}

function Etiqueta({
  n,
  title,
  text,
  lado,
}: {
  n: number;
  title: string;
  text: string;
  lado: "esq" | "dir";
}) {
  const esq = lado === "esq";
  return (
    <div className={`relative ${esq ? "text-right" : ""}`}>
      {/* linha de chamada apontando para a moldura */}
      <span
        aria-hidden
        className={`absolute top-3 hidden h-px w-6 bg-border lg:block xl:w-10 ${
          esq ? "-right-6 xl:-right-10" : "-left-6 xl:-left-10"
        }`}
      />
      <div className={`flex items-center gap-2 ${esq ? "justify-end" : ""}`}>
        <span className={esq ? "order-2" : ""}>
          <Marcador n={n} />
        </span>
        <h3 className="text-[15px] font-semibold text-ink">{title}</h3>
      </div>
      <p className="mt-1.5 text-[14px] leading-relaxed text-text-muted">
        {text}
      </p>
    </div>
  );
}

export default function Vitrine() {
  const itens = storefront.items;

  return (
    <section id="vitrine" className="section">
      <div className="wrap">
        <Reveal className="max-w-2xl">
          <Badge>{storefront.badge}</Badge>
          <h2 className="section-title mt-7 text-balance">
            {storefront.title}
          </h2>
          <p className="section-sub mt-6">{storefront.text}</p>
        </Reveal>

        <Reveal delay={0.12} className="mt-12 sm:mt-16">
          <div className="grid grid-cols-1 items-stretch gap-x-6 lg:grid-cols-[1fr_minmax(0,520px)_1fr] xl:gap-x-10">
            {/* coluna esquerda: 1 e 3, empurradas para as pontas */}
            <div className="hidden flex-col justify-between py-4 lg:flex">
              <Etiqueta n={1} lado="esq" {...itens[0]} />
              <Etiqueta n={3} lado="esq" {...itens[2]} />
            </div>

            <div className="relative mx-auto w-full max-w-[520px]">
              <VizVitrine />
              {ancoras.map((a, i) => (
                <span
                  key={i}
                  className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                  style={{ top: a.top, left: a.left }}
                >
                  <Marcador n={i + 1} />
                </span>
              ))}
            </div>

            {/* coluna direita: 2 e 4 */}
            <div className="hidden flex-col justify-between py-4 lg:flex">
              <Etiqueta n={2} lado="dir" {...itens[1]} />
              <Etiqueta n={4} lado="dir" {...itens[3]} />
            </div>
          </div>

          {/* abaixo do lg: as mesmas anotações, numeradas, sob a imagem */}
          <ol className="mx-auto mt-10 grid max-w-[520px] grid-cols-1 gap-5 sm:max-w-none sm:grid-cols-2 lg:hidden">
            {itens.map((item, i) => (
              <li key={item.title} className="flex gap-3">
                <span className="mt-0.5">
                  <Marcador n={i + 1} />
                </span>
                <span>
                  <h3 className="text-[15px] font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-text-muted">
                    {item.text}
                  </p>
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
