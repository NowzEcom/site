/* =========================================================
   MINI-UIs dos cards de Operação.

   Mesmo formato dos cards da LP em produção: uma faixa de
   ilustração no topo do card e o texto embaixo. O que muda é que
   aqui a ilustração é a própria interface do produto, não um
   desenho decorativo.

   Três regras que valem para as quatro:

   1. Nada de número. Barras chapadas no lugar de valor, quantidade
      ou contagem — a página inteira evita inventar métrica, e uma
      mini-UI com "312 pedidos" seria exatamente isso. Palavra de
      status (Pago, Enviado) fica: é vocabulário de interface, não
      resultado de loja.

   2. Nada de cor de texto fixa. O card alterna claro e escuro, e a
      cor do texto é herdada (`.card-dark` já pinta o card de
      branco); o secundário sai de `opacity`, não de `text-*`.
      Preenchimento e filete usam `bg-border` / `border-border`,
      que o próprio globals.css inverte dentro do card escuro.

   3. Um único ponto de acento por ilustração, como no mockup do
      painel — a laranja aparece pouco de propósito.
   ========================================================= */

/* linha de barra chapada: o "valor" de qualquer campo */
function Barra({ w, className = "" }: { w: number; className?: string }) {
  return (
    <span
      className={`block h-1.5 rounded-full bg-border ${className}`}
      style={{ width: `${w}px` }}
    />
  );
}

/* moldura comum: a faixa de 190px, com o conteúdo colado no topo e
   desvanecendo na base para o texto do card assumir */
function Palco({ children }: { children: React.ReactNode }) {
  return (
    <div className="fade-bottom h-full overflow-hidden px-5 pt-5">
      {children}
    </div>
  );
}

/* --- Pedidos: a fila de pedidos com status ---------------- */
const pedidos = [
  { status: "Pago", destaque: true },
  { status: "Enviado", destaque: false },
  { status: "Em separação", destaque: false },
];

export function VizPedidos() {
  return (
    <Palco>
      <div className="flex flex-col gap-2">
        {pedidos.map((p) => (
          <div
            key={p.status}
            className="flex items-center gap-3 rounded-control border border-border px-3 py-2.5"
          >
            <span
              className={`h-6 w-6 shrink-0 rounded-control ${
                p.destaque ? "bg-accent" : "bg-border"
              }`}
            />
            <span className="flex flex-1 flex-col gap-1.5">
              <Barra w={72} />
              <Barra w={44} className="opacity-60" />
            </span>
            <span className="shrink-0 rounded-control border border-border px-2 py-0.5 text-[11px] opacity-70">
              {p.status}
            </span>
          </div>
        ))}
      </div>
    </Palco>
  );
}

/* --- Clientes: a base de quem compra ---------------------- */
export function VizClientes() {
  return (
    <Palco>
      <div className="flex flex-col gap-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="flex items-center gap-3 rounded-control border border-border px-3 py-2.5"
          >
            {/* avatar: o único círculo da página que não é anel de
                animação — aqui ele é o próprio componente de UI */}
            <span
              className={`h-7 w-7 shrink-0 rounded-full ${
                i === 0 ? "bg-accent" : "bg-border"
              }`}
            />
            <span className="flex flex-1 flex-col gap-1.5">
              <Barra w={i === 1 ? 84 : 96} />
              <Barra w={i === 2 ? 52 : 64} className="opacity-60" />
            </span>
            {/* o "histórico": pontinhos de pedidos anteriores */}
            <span className="flex shrink-0 items-center gap-1">
              {[0, 1, 2].map((d) => (
                <span
                  key={d}
                  className="h-1.5 w-1.5 rounded-full bg-border"
                />
              ))}
            </span>
          </div>
        ))}
      </div>
    </Palco>
  );
}

/* --- Produtos: a grade do catálogo ------------------------ */
export function VizProdutos() {
  return (
    <Palco>
      <div className="grid grid-cols-4 gap-2.5">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <div
            key={i}
            className="overflow-hidden rounded-control border border-border"
          >
            <span className="block aspect-square bg-border opacity-60" />
            <span className="flex flex-col gap-1 p-1.5">
              <Barra w={i % 2 === 0 ? 40 : 30} />
              <span
                className={`block h-1.5 w-4 rounded-full ${
                  i === 0 ? "bg-accent" : "bg-border opacity-60"
                }`}
              />
            </span>
          </div>
        ))}
      </div>
    </Palco>
  );
}

/* --- Estoque: disponibilidade por variante ----------------
   As colunas vêm do antigo card de estoque da LP em produção,
   com o card que atravessa o quadro (.drift-card). É a única das
   quatro que reaproveita um desenho existente, porque ele já
   dizia exatamente isto. */
const colunas = [
  [56, 34, 44],
  [38, 62, 30],
  [48, 36, 54],
];

export function VizEstoque() {
  return (
    <div className="relative flex h-full items-start justify-center gap-3 px-8 pt-6">
      {colunas.map((col, i) => (
        <div key={i} className="flex w-full max-w-24 flex-col gap-1.5">
          <span className="block h-1 w-7 rounded-full bg-border" />
          {col.map((h, j) => (
            <div
              key={j}
              className="w-full rounded-control border border-border bg-border/50"
              style={{ height: `${h}px` }}
            />
          ))}
        </div>
      ))}

      {/* a variante atravessando o quadro, como na versão anterior */}
      <div className="drift-card absolute left-1/2 top-[42%] z-10 -ml-12 w-24 rounded-control border border-border bg-surface p-2">
        <span className="block h-1.5 w-10 rounded-full bg-accent" />
        <span className="mt-1.5 block h-1.5 w-16 rounded-full bg-border" />
        <span className="mt-1.5 block h-1.5 w-8 rounded-full bg-border opacity-60" />
      </div>
    </div>
  );
}

/* o card pede a ilustração pela mesma chave que já vinha do
   conteúdo, para a ordem dos cards continuar mandando em data/ */
export const vizPorChave: Record<string, React.ComponentType> = {
  pedidos: VizPedidos,
  clientes: VizClientes,
  produtos: VizProdutos,
  estoque: VizEstoque,
};
