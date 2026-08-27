import { ArrowRight } from "lucide-react";
import { extensibilidade } from "@/data/content";

const { evento } = extensibilidade;

/* Extensibilidade — o evento saindo da plataforma.

   A versão anterior desta seção era uma árvore com três cartões
   gigantes: a mesma lista de "título + frase" das outras seções, só
   que dentro de um painel escuro. Trocar a moldura não trocava o
   dispositivo.

   Aqui a prova é o próprio payload. É o vocabulário de quem avalia
   uma plataforma por integração — e é o único bloco monoespaçado da
   página inteira, então não repete o desenho de nenhuma outra dobra.

   O JSON é montado em spans, não escrito à mão numa <pre>: assim o
   destaque de sintaxe sai dos tokens do design system e o bloco
   quebra bem no mobile. */
export default function VizEvento() {
  return (
    <div className="card-lux card-dark relative overflow-hidden">
      {/* cabeçalho: de onde sai e para onde vai */}
      <div className="flex flex-col gap-3 border-b border-white/12 px-5 py-4 sm:flex-row sm:items-center sm:gap-4 sm:px-6">
        <span className="inline-flex w-fit items-center gap-2 rounded-control bg-accent px-2.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-ink">
          {evento.label}
        </span>
        <code className="font-mono text-[13px] text-white">{evento.nome}</code>

        <span className="hidden flex-1 sm:block" />

        <span className="flex min-w-0 items-center gap-2 text-white/55">
          <ArrowRight size={14} strokeWidth={1.75} className="shrink-0" />
          <code className="truncate font-mono text-[12px]">
            {evento.metodo} {evento.destino}
          </code>
        </span>
      </div>

      {/* corpo: o payload */}
      <div className="overflow-x-auto px-5 py-5 sm:px-6">
        <pre className="font-mono text-[13px] leading-[1.9] text-white/70">
          <code>
            {"{"}
            {evento.payload.map((linha, i) => (
              <span key={linha.chave} className="block pl-5">
                <span className="text-white/45">&quot;{linha.chave}&quot;</span>
                <span className="text-white/30">: </span>
                <span
                  className={
                    linha.tipo === "destaque"
                      ? "text-accent"
                      : linha.tipo === "numero"
                        ? "text-white"
                        : "text-white/85"
                  }
                >
                  {linha.valor}
                </span>
                {/* sem vírgula na última linha: um payload de exemplo
                    com JSON inválido é a primeira coisa que quem avalia
                    integração repara */}
                {i < evento.payload.length - 1 && (
                  <span className="text-white/30">,</span>
                )}
              </span>
            ))}
            {"}"}
          </code>
        </pre>
      </div>

      {/* rodapé: as três capacidades, em prosa */}
      <div className="flex flex-col gap-3 border-t border-white/12 px-5 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-8 sm:px-6">
        <p className="max-w-[70ch] text-[14px] leading-relaxed text-white/60">
          {extensibilidade.rodape}
        </p>
        <span className="shrink-0 rounded-control border border-white/15 px-2 py-0.5 text-[10px] uppercase tracking-widest text-white/45">
          {evento.demoLabel}
        </span>
      </div>
    </div>
  );
}
