import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Geist, Inter } from "next/font/google";
import {
  ArrowRight,
  Check,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  QrCode,
} from "lucide-react";

/* Geist Sans vem do next/font/google — sem dependência nova.
   A Inter fica carregada só para o comparativo no fim da página. */
const geist = Geist({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  title: "Amostra de paleta — Nowzecom",
  robots: { index: false, follow: false },
};


/* =========================================================
   PÁGINA DE AMOSTRA — isolada de propósito.
   Não importa nada de /components nem de /data, e não altera
   globals.css. Serve só para ver a paleta funcionando:
     fundo   #FAF6F2   ação #0A0A0A   acento #FF6B2C
   Descartar quando a decisão estiver tomada.
   ========================================================= */

const C = {
  bg: "#FAF6F2",
  surface: "#FFFFFF",
  ink: "#0A0A0A",
  muted: "#5A5450",
  faint: "#8A817B",
  border: "#E8E0D8",
  orange: "#FF6B2C",
};

function Btn({
  children,
  variant = "primary",
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "orange";
}) {
  if (variant === "secondary") {
    return (
      <span
        className="inline-flex h-12 cursor-pointer items-center gap-2 text-[15px] font-medium"
        style={{ color: C.ink }}
      >
        {children}
        <ArrowRight size={16} strokeWidth={1.75} />
      </span>
    );
  }
  const isOrange = variant === "orange";
  return (
    <span
      className="inline-flex h-12 cursor-pointer items-center justify-center rounded-lg px-6 text-[15px] font-medium"
      style={{
        background: isOrange ? C.orange : C.ink,
        color: isOrange ? C.ink : "#FFFFFF",
      }}
    >
      {children}
    </span>
  );
}

function Section({
  children,
  alt = false,
}: {
  children: React.ReactNode;
  alt?: boolean;
}) {
  return (
    <section
      className="px-6 py-16 sm:py-24"
      style={{ background: alt ? C.surface : "transparent" }}
    >
      <div className="mx-auto max-w-[1120px]">{children}</div>
    </section>
  );
}

const ways = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    tag: "Padrão",
    text: "O cliente monta o carrinho e o pedido chega pronto na sua conversa, com os itens listados. Você negocia e recebe como sempre fez.",
  },
  {
    icon: ExternalLink,
    title: "Checkout externo",
    text: "Já usa Yampi ou Cartpanda? Conecta em um clique. Seus produtos, variações e imagens sincronizam sozinhos.",
  },
  {
    icon: QrCode,
    title: "Pix na sua loja",
    text: "Checkout transparente com Pix pela sua conta Mercado Pago. O dinheiro cai direto na sua conta — a gente não fica no meio.",
  },
];

const swatches = [
  { name: "Fundo", hex: C.bg, role: "base da página" },
  { name: "Superfície", hex: C.surface, role: "cards sobre o creme" },
  { name: "Tinta", hex: C.ink, role: "texto e ação primária" },
  { name: "Texto suave", hex: C.muted, role: "apoio (cinza quente)" },
  { name: "Borda", hex: C.border, role: "estrutura (creme escuro)" },
  { name: "Acento", hex: C.orange, role: "selo, ícone, marcador" },
];

const contrasts = [
  { pair: "Tinta sobre fundo", ratio: "18,4:1", ok: true },
  { pair: "Texto suave sobre fundo", ratio: "7,1:1", ok: true },
  { pair: "Preto sobre laranja", ratio: "7,39:1", ok: true },
  { pair: "Branco sobre laranja", ratio: "2,84:1", ok: false },
  { pair: "Laranja sobre fundo (texto)", ratio: "2,64:1", ok: false },
];

export default function Amostra() {
  /* Página de trabalho interno: continua acessível em desenvolvimento,
     mas responde 404 em produção. Só `noindex` não bastava — a rota
     seguia pública para quem soubesse o endereço. Para publicá-la de
     novo, basta remover estas duas linhas. */
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <div
      className={`${geist.className} relative z-10 min-h-screen`}
      style={{ background: C.bg, color: C.ink, letterSpacing: "0" }}
    >
      {/* ---------- nav ---------- */}
      <header
        className="sticky top-0 z-50 border-b px-6"
        style={{ background: C.bg, borderColor: C.border }}
      >
        <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between">
          <span
            className="text-[17px] font-medium"
            style={{ letterSpacing: "-0.04em" }}
          >
            nowzecom
          </span>
          <nav className="hidden gap-8 text-sm md:flex" style={{ color: C.muted }}>
            <span>Recursos</span>
            <span>Preço</span>
            <span>Ajuda</span>
          </nav>
          <div className="flex items-center gap-5">
            <span className="hidden text-sm sm:inline" style={{ color: C.muted }}>
              Entrar
            </span>
            <Btn>Criar minha loja</Btn>
          </div>
        </div>
      </header>

      {/* ---------- hero ---------- */}
      <Section>
        <div className="mx-auto max-w-[760px] text-center">
          <p
            className="text-[13px] font-medium uppercase"
            style={{ color: C.muted, letterSpacing: "0.06em" }}
          >
            Plataforma de e-commerce brasileira
          </p>
          <h1
            className="mx-auto mt-6 text-[36px] font-semibold leading-[1.05] sm:text-[56px]"
            style={{ letterSpacing: "-0.035em" }}
          >
            Sua loja online.
            <br />
            Vendendo pelo WhatsApp.
          </h1>
          <p
            className="mx-auto mt-6 max-w-[620px] text-[17px] leading-relaxed sm:text-[20px]"
            style={{ color: C.muted }}
          >
            Monte seu catálogo, personalize sua vitrine e receba os pedidos
            direto na conversa. Quando quiser escalar, plugue Pix ou checkout
            externo sem trocar de plataforma.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <Btn>Criar minha loja</Btn>
            <Btn variant="secondary">Ver uma loja pronta</Btn>
          </div>
          <p className="mt-7 text-[14px]" style={{ color: C.faint }}>
            Grátis para começar · Sem cartão · No ar hoje
          </p>
        </div>
      </Section>

      {/* ---------- três formas de vender ---------- */}
      <Section alt>
        <div className="text-center">
          <h2
            className="text-[28px] font-semibold sm:text-[36px]"
            style={{ letterSpacing: "-0.025em" }}
          >
            Venda do jeito que já funciona pra você
          </h2>
          <p
            className="mx-auto mt-5 max-w-[620px] text-[17px] leading-relaxed"
            style={{ color: C.muted }}
          >
            O checkout do Nowzecom é plugável. Você escolhe como o cliente
            finaliza — e muda quando quiser.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {ways.map((w) => {
            const Icon = w.icon;
            const featured = Boolean(w.tag);
            return (
              <div
                key={w.title}
                className="rounded-xl p-8"
                style={{
                  background: C.bg,
                  border: featured
                    ? `2px solid ${C.ink}`
                    : `1px solid ${C.border}`,
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <Icon
                    size={24}
                    strokeWidth={1.5}
                    style={{ color: featured ? C.orange : C.ink }}
                  />
                  {w.tag && (
                    <span
                      className="rounded-md px-2.5 py-1 text-[12px] font-medium"
                      style={{ background: C.orange, color: C.ink }}
                    >
                      {w.tag}
                    </span>
                  )}
                </div>
                <h3 className="mt-6 text-[19px] font-semibold">{w.title}</h3>
                <p
                  className="mt-3 text-[15px] leading-relaxed"
                  style={{ color: C.muted }}
                >
                  {w.text}
                </p>
              </div>
            );
          })}
        </div>

        <p className="mt-14 text-center text-[20px] font-medium">
          Trocar de checkout é uma configuração, não uma migração.
        </p>
      </Section>

      {/* ---------- passos: laranja como marcador, nunca como texto ---------- */}
      <Section>
        <h2
          className="text-center text-[28px] font-semibold sm:text-[36px]"
          style={{ letterSpacing: "-0.025em" }}
        >
          Três passos até a primeira venda
        </h2>
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-3">
          {[
            ["01", "Cadastre seus produtos", "Um por um ou tudo de uma vez por planilha. Variações, fotos e estoque inclusos."],
            ["02", "Deixe com a sua cara", "Logo, cores, banner e domínio próprio. Sem mexer em código."],
            ["03", "Compartilhe o link", "Bio do Instagram, status do WhatsApp, grupo. O pedido chega pra você."],
          ].map(([n, t, d]) => (
            <div key={n}>
              <span
                className="block h-1 w-10 rounded-full"
                style={{ background: C.orange }}
              />
              <span
                className="mt-5 block text-[40px] font-semibold leading-none"
                style={{ color: C.border, letterSpacing: "-0.03em" }}
              >
                {n}
              </span>
              <h3 className="mt-4 text-[19px] font-semibold">{t}</h3>
              <p
                className="mt-2 max-w-sm text-[15px] leading-relaxed"
                style={{ color: C.muted }}
              >
                {d}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* ---------- FAQ ---------- */}
      <Section alt>
        <div className="mx-auto max-w-[760px]">
          <h2
            className="text-center text-[28px] font-semibold sm:text-[36px]"
            style={{ letterSpacing: "-0.025em" }}
          >
            Perguntas frequentes
          </h2>
          <div className="mt-12">
            {[
              ["Preciso de CNPJ pra abrir a loja?", "Não para começar. Você monta a loja e vende pelo WhatsApp como pessoa física. O CNPJ vira necessário quando você conectar Pix ou checkout externo, porque quem exige é o provedor de pagamento.", true],
              ["Como eu recebo o dinheiro das vendas?", "Direto, sempre. No WhatsApp, você combina com o cliente como sempre fez. No Pix, cai na sua conta Mercado Pago. No checkout externo, cai no seu Yampi ou Cartpanda.", false],
              ["Tem fidelidade ou multa pra cancelar?", "Não. É mês a mês. Cancelou, sua loja volta pro plano grátis no fim do período pago.", false],
            ].map(([q, a, open]) => (
              <details
                key={q as string}
                open={open as boolean}
                className="group border-b"
                style={{ borderColor: C.border }}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-medium [&::-webkit-details-marker]:hidden">
                  {q}
                  <Plus
                    size={18}
                    strokeWidth={1.75}
                    className="shrink-0 group-open:hidden"
                    style={{ color: C.faint }}
                  />
                  <Minus
                    size={18}
                    strokeWidth={1.75}
                    className="hidden shrink-0 group-open:block"
                    style={{ color: C.orange }}
                  />
                </summary>
                <p
                  className="pb-6 text-[16px] leading-relaxed"
                  style={{ color: C.muted }}
                >
                  {a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      {/* ---------- CTA final: único bloco escuro ---------- */}
      <section className="px-6 py-24" style={{ background: C.ink }}>
        <div className="mx-auto max-w-[1120px] text-center">
          <h2
            className="text-[28px] font-semibold text-white sm:text-[40px]"
            style={{ letterSpacing: "-0.03em" }}
          >
            Sua loja pode estar no ar antes do fim do dia.
          </h2>
          <p className="mt-5 text-[17px]" style={{ color: "#A3A3A3" }}>
            Grátis para começar. Sem cartão.
          </p>
          {/* no escuro a laranja tem contraste de sobra — aqui ela pode liderar */}
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <span
              className="inline-flex h-12 items-center justify-center rounded-lg px-6 text-[15px] font-medium"
              style={{ background: C.surface, color: C.ink }}
            >
              Criar minha loja
            </span>
            <span
              className="inline-flex h-12 items-center justify-center rounded-lg px-6 text-[15px] font-medium"
              style={{ background: C.orange, color: C.ink }}
            >
              Variante laranja
            </span>
          </div>
        </div>
      </section>

      {/* ---------- tokens e contraste ---------- */}
      <Section>
        <h2
          className="text-[24px] font-semibold"
          style={{ letterSpacing: "-0.025em" }}
        >
          Tokens
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {swatches.map((s) => (
            <div key={s.name}>
              <div
                className="h-20 w-full rounded-lg"
                style={{ background: s.hex, border: `1px solid ${C.border}` }}
              />
              <p className="mt-3 text-[14px] font-medium">{s.name}</p>
              <p className="font-mono text-[12px]" style={{ color: C.faint }}>
                {s.hex}
              </p>
              <p className="mt-1 text-[12px]" style={{ color: C.muted }}>
                {s.role}
              </p>
            </div>
          ))}
        </div>

        <h2
          className="mt-16 text-[24px] font-semibold"
          style={{ letterSpacing: "-0.025em" }}
        >
          Contraste
        </h2>
        <div className="mt-6 max-w-[560px]">
          {contrasts.map((c) => (
            <div
              key={c.pair}
              className="flex items-center justify-between gap-4 border-b py-3"
              style={{ borderColor: C.border }}
            >
              <span className="text-[15px]">{c.pair}</span>
              <span className="flex items-center gap-3">
                <span
                  className="font-mono text-[14px]"
                  style={{ color: C.muted }}
                >
                  {c.ratio}
                </span>
                {c.ok ? (
                  <Check size={16} strokeWidth={2} style={{ color: C.ink }} />
                ) : (
                  <span
                    className="rounded px-2 py-0.5 text-[12px] font-medium"
                    style={{ background: C.orange, color: C.ink }}
                  >
                    evitar
                  </span>
                )}
              </span>
            </div>
          ))}
        </div>
      </Section>

      {/* ---------- tipografia: mesma frase nas duas fontes ---------- */}
      <Section alt>
        <h2
          className="text-[24px] font-semibold"
          style={{ letterSpacing: "-0.025em" }}
        >
          Geist ou Inter
        </h2>
        <p className="mt-3 text-[15px]" style={{ color: C.muted }}>
          Mesmo texto, mesmo corpo, mesmo tracking. A página inteira acima está
          em Geist.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2">
          {[
            { label: "Geist", cls: geist.className },
            { label: "Inter", cls: inter.className },
          ].map((f) => (
            <div
              key={f.label}
              className={`${f.cls} rounded-xl p-8`}
              style={{ background: C.bg, border: `1px solid ${C.border}` }}
            >
              <p
                className="text-[12px] font-medium uppercase"
                style={{ color: C.faint, letterSpacing: "0.08em" }}
              >
                {f.label}
              </p>

              <p
                className="mt-6 text-[40px] font-semibold leading-[1.05]"
                style={{ letterSpacing: "-0.035em" }}
              >
                Sua loja online.
                <br />
                Vendendo pelo WhatsApp.
              </p>

              <p
                className="mt-6 text-[17px] leading-relaxed"
                style={{ color: C.muted }}
              >
                Monte seu catálogo, personalize sua vitrine e receba os pedidos
                direto na conversa.
              </p>

              {/* números: onde as duas mais divergem */}
              <p
                className="mt-6 text-[32px] font-semibold"
                style={{ letterSpacing: "-0.03em" }}
              >
                R$ 49 · 1.280 pedidos · 99,9%
              </p>

              <p className="mt-6 text-[15px]" style={{ color: C.muted }}>
                aegRSJ1lI0O · Grátis para começar · Sem cartão
              </p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
