"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Boxes,
  LayoutDashboard,
  Megaphone,
  MessageCircle,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";
import { visibilidade } from "@/data/content";
import { empresa } from "@/data/empresa";

const bars = [42, 58, 45, 70, 62, 84, 76, 95, 88, 100, 92, 110];

const sideItems = [
  { icon: LayoutDashboard, label: "Visão geral", active: true },
  { icon: Boxes, label: "Produtos", active: false },
  { icon: ShoppingBag, label: "Pedidos", active: false },
  { icon: MessageCircle, label: "WhatsApp", active: false },
  { icon: Megaphone, label: "Canais", active: false },
];

/* Moldura de navegador simplificada: barra de 36px, três círculos,
   borda 1px. Sem sombra, sem perspectiva. */
export default function DashboardMockup() {
  return (
    /* Ilustração, não interface: os KPIs e valores aqui são fictícios.
       role="img" + aria-label descrevem o conjunto e impedem que um
       leitor de tela anuncie número inventado como se fosse dado real.
       É também por isso que os rótulos internos continuam em 10px —
       eles compõem a densidade visual de um painel, não são texto
       para ler. */
    <motion.div
      role="img"
      aria-label="Prévia do painel da Nowzecom, com indicadores de vendas, pedidos recentes e gráfico de faturamento."
      className="fade-bottom relative mx-auto w-full max-w-5xl overflow-hidden rounded-card border border-border bg-surface"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* barra de janela */}
      <div className="flex h-9 items-center gap-2 border-b border-border px-4">
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="ml-3 text-[11px] text-faint">
          {new URL(empresa.painel).host}
        </span>
      </div>

      <div className="flex">
        {/* sidebar */}
        <div className="hidden w-44 shrink-0 flex-col gap-1 border-r border-border p-3 sm:flex">
          {sideItems.map(({ icon: Icon, label, active }) => (
            <div
              key={label}
              className={`flex items-center gap-2 rounded-control px-3 py-2 text-xs ${
                active
                  ? "bg-ink font-medium text-white"
                  : "text-text-muted"
              }`}
            >
              <Icon size={14} strokeWidth={1.75} />
              {label}
            </div>
          ))}
        </div>

        {/* conteúdo */}
        <div className="flex-1 bg-bg p-4 sm:p-5">
          <div className="mb-3 grid grid-cols-3 gap-3">
            {[
              { label: "Faturamento hoje", value: "R$ 48.720" },
              { label: "Pedidos", value: "312" },
              { label: "Ticket médio", value: "R$ 156" },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-control border border-border bg-surface p-3"
              >
                <p className="text-[10px] text-text-muted">{kpi.label}</p>
                <p className="mt-1 text-sm font-semibold [font-variant-numeric:tabular-nums] sm:text-lg">
                  {kpi.value}
                </p>
                <p className="mt-1 flex items-center gap-1 text-[10px] text-text-muted">
                  <TrendingUp size={10} strokeWidth={2} /> +12%
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-control border border-border bg-surface p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="flex items-center gap-2 text-xs font-medium">
                <BarChart3 size={14} strokeWidth={1.75} />
                Vendas — últimos 12 dias
              </p>
              {/* era "Tempo real" — uma promessa técnica em cima de
                  números inventados. Agora a etiqueta diz o que a
                  ilustração é. */}
              <span className="rounded-control border border-border px-2 py-0.5 text-[10px] text-text-muted">
                {visibilidade.demoLabel}
              </span>
            </div>
            <div className="flex h-28 items-end gap-1.5 sm:gap-2">
              {bars.map((h, i) => (
                <div
                  key={i}
                  /* só a última barra recebe o acento — o resto é tinta suave */
                  className={`flex-1 rounded-t-sm ${
                    i === bars.length - 1 ? "bg-accent" : "bg-ink/10"
                  }`}
                  style={{ height: `${(h / 110) * 100}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
