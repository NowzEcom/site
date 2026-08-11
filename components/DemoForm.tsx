"use client";

import { useState } from "react";
import { CalendarDays, CheckCircle2, Loader2 } from "lucide-react";
import { demo } from "@/data/content";
import { empresa } from "@/data/empresa";

const fieldClass =
  "w-full rounded-tile border border-border bg-surface px-4 py-3 text-sm text-ink placeholder:text-text-muted backdrop-blur transition-colors focus:border-accent/60 focus:outline-none disabled:opacity-60";

type Estado = "parado" | "enviando" | "enviado";

export default function DemoForm() {
  const [estado, setEstado] = useState<Estado>("parado");
  const [erro, setErro] = useState<string | null>(null);

  if (estado === "enviado") {
    return (
      <div className="glass flex flex-col items-center gap-4 p-10 text-center">
        <CheckCircle2 size={40} strokeWidth={1.5} className="text-ink" />
        <p className="text-base leading-relaxed text-text-muted">
          {demo.form.success}
        </p>
      </div>
    );
  }

  async function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErro(null);
    setEstado("enviando");

    const dados = Object.fromEntries(new FormData(evento.currentTarget));

    try {
      const resposta = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados),
      });

      const corpo = await resposta.json().catch(() => ({}));

      if (!resposta.ok) {
        /* a tela de sucesso só aparece quando o lead saiu de verdade.
           Falhando, o visitante recebe uma saída pelo WhatsApp em vez
           de um "recebemos!" que não aconteceu. */
        setErro(
          corpo?.erro === "indisponivel"
            ? `Não conseguimos enviar agora. Chame no WhatsApp ${empresa.whatsapp.exibicao} que a gente te atende na hora.`
            : (corpo?.erro ??
              "Não foi possível enviar. Confira os dados e tente de novo."),
        );
        setEstado("parado");
        return;
      }

      setEstado("enviado");
    } catch {
      setErro(
        `Sem conexão com o servidor. Chame no WhatsApp ${empresa.whatsapp.exibicao} que a gente te atende na hora.`,
      );
      setEstado("parado");
    }
  }

  const enviando = estado === "enviando";

  return (
    <form className="glass flex flex-col gap-4 p-7 sm:p-8" onSubmit={enviar}>
      <input
        type="text"
        name="name"
        required
        autoComplete="name"
        disabled={enviando}
        placeholder={demo.form.name}
        className={fieldClass}
      />
      <input
        type="email"
        name="email"
        required
        autoComplete="email"
        disabled={enviando}
        placeholder={demo.form.email}
        className={fieldClass}
      />
      <input
        type="tel"
        name="whatsapp"
        required
        autoComplete="tel"
        disabled={enviando}
        placeholder={demo.form.whatsapp}
        className={fieldClass}
      />
      <select
        name="revenue"
        required
        defaultValue=""
        disabled={enviando}
        className={`${fieldClass} appearance-none [&>option]:bg-surface`}
      >
        <option value="" disabled>
          {demo.form.revenue}
        </option>
        {demo.form.revenueOptions.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <textarea
        name="message"
        rows={4}
        disabled={enviando}
        placeholder={demo.form.message}
        className={`${fieldClass} resize-none`}
      />

      {/* isca de spam: fora da tela e fora da ordem de tabulação,
          então nenhum humano (nem leitor de tela) esbarra nela */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      {erro && (
        <p
          role="alert"
          className="rounded-tile border border-danger/30 bg-danger/5 px-4 py-3 text-sm leading-relaxed text-danger"
        >
          {erro}
        </p>
      )}

      <button
        type="submit"
        disabled={enviando}
        className="btn btn-md btn-primary mt-2 w-full disabled:opacity-70"
      >
        {enviando ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Enviando…
          </>
        ) : (
          <>
            <CalendarDays size={16} />
            {demo.form.submit}
          </>
        )}
      </button>
    </form>
  );
}
