import { NextResponse } from "next/server";
import { empresa } from "@/data/empresa";

/* =========================================================
   RECEBIMENTO DE LEAD DA DEMO

   Antes disto, o formulário de /demo fazia preventDefault(),
   mostrava "Recebemos o seu pedido!" e descartava os dados.
   Todo lead que chegasse estava perdido.

   Regra que governa este arquivo: NUNCA responder sucesso sem
   ter certeza de que o lead saiu daqui. É preferível o visitante
   ver um erro e tentar de novo (ou chamar no WhatsApp) do que ir
   embora achando que foi contatado.

   Envio por HTTP direto na API do Resend — a mesma ferramenta de
   e-mail transacional que a plataforma já usa. Sem SDK novo.
   ========================================================= */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Lead = {
  name: string;
  email: string;
  whatsapp: string;
  revenue: string;
  message?: string;
  /* campo isca: invisível para humanos, irresistível para bot */
  website?: string;
};

const MAX = { name: 120, email: 160, whatsapp: 40, revenue: 60, message: 2000 };

function limpar(valor: unknown, max: number): string {
  return typeof valor === "string" ? valor.trim().slice(0, max) : "";
}

/* validação proposital de e-mail: só o que impede erro de digitação
   óbvio. Regex ambiciosa demais rejeita endereço válido — e um lead
   recusado é pior que um e-mail que volta. */
const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapar(texto: string): string {
  return texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function POST(request: Request) {
  let corpo: Lead;

  try {
    corpo = await request.json();
  } catch {
    return NextResponse.json(
      { erro: "Não foi possível ler os dados enviados." },
      { status: 400 },
    );
  }

  /* bot preencheu o campo isca: responde 200 para não ensinar o
     robô a burlar, mas não envia nada */
  if (limpar(corpo.website, 100)) {
    return NextResponse.json({ ok: true });
  }

  const lead = {
    name: limpar(corpo.name, MAX.name),
    email: limpar(corpo.email, MAX.email),
    whatsapp: limpar(corpo.whatsapp, MAX.whatsapp),
    revenue: limpar(corpo.revenue, MAX.revenue),
    message: limpar(corpo.message, MAX.message),
  };

  if (!lead.name || !lead.email || !lead.whatsapp || !lead.revenue) {
    return NextResponse.json(
      { erro: "Preencha nome, e-mail, WhatsApp e faturamento." },
      { status: 400 },
    );
  }

  if (!EMAIL_OK.test(lead.email)) {
    return NextResponse.json(
      { erro: "Confira o e-mail informado." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const remetente = process.env.LEAD_FROM_EMAIL;

  /* Sem credencial não há entrega possível. Log alto e erro honesto:
     o silêncio aqui é exatamente o bug que este arquivo existe para
     nunca mais repetir. */
  if (!apiKey || !remetente) {
    console.error(
      "[demo] RESEND_API_KEY ou LEAD_FROM_EMAIL ausente — lead NÃO enviado:",
      JSON.stringify(lead),
    );
    return NextResponse.json(
      { erro: "indisponivel", contato: empresa.whatsapp.exibicao },
      { status: 503 },
    );
  }

  const linhas = [
    ["Nome", lead.name],
    ["E-mail", lead.email],
    ["WhatsApp", lead.whatsapp],
    ["Faturamento", lead.revenue],
    ["Mensagem", lead.message || "—"],
  ];

  const html = `
    <h2 style="font-family:sans-serif">Novo pedido de demonstração</h2>
    <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">
      ${linhas
        .map(
          ([rotulo, valor]) =>
            `<tr>
               <td style="padding:6px 14px 6px 0;color:#5a5450">${rotulo}</td>
               <td style="padding:6px 0"><b>${escapar(valor)}</b></td>
             </tr>`,
        )
        .join("")}
    </table>
    <p style="font-family:sans-serif;font-size:12px;color:#8a817b">
      Enviado pelo formulário de ${empresa.siteExibicao}/demo
    </p>`;

  try {
    const resposta = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: remetente,
        to: [empresa.emailGeral],
        /* respondendo o e-mail, a resposta vai direto para o lead */
        reply_to: lead.email,
        subject: `Demo — ${lead.name} (${lead.revenue})`,
        html,
      }),
    });

    if (!resposta.ok) {
      const detalhe = await resposta.text();
      /* o lead vai inteiro para o log: mesmo falhando a entrega,
         ele fica recuperável no servidor */
      console.error(
        `[demo] Resend respondeu ${resposta.status}: ${detalhe} — lead:`,
        JSON.stringify(lead),
      );
      return NextResponse.json(
        { erro: "indisponivel", contato: empresa.whatsapp.exibicao },
        { status: 502 },
      );
    }
  } catch (e) {
    console.error("[demo] falha de rede ao enviar — lead:", JSON.stringify(lead), e);
    return NextResponse.json(
      { erro: "indisponivel", contato: empresa.whatsapp.exibicao },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
