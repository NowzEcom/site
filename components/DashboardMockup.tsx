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
import { brand } from "@/data/content";

const bars = [42, 58, 45, 70, 62, 84, 76, 95, 88, 100, 92, 110];

const sideItems = [
  { icon: LayoutDashboard, label: "Visão geral", active: true },
  { icon: Boxes, label: "Produtos", active: false },
  { icon: ShoppingBag, label: "Pedidos", active: false },
  { icon: MessageCircle, label: "WhatsApp", active: false },
  { icon: Megaphone, label: "Canais", active: false },
];

export default function DashboardMockup() {
  return (
    <motion.div
      className="fade-bottom relative mx-auto w-full max-w-4xl animate-float rounded-2xl border border-white/15 bg-bg-alt/90 shadow-[0_-20px_80px_rgba(120,140,255,0.18),0_30px_80px_rgba(0,0,0,0.6)] backdrop-blur [transform-style:preserve-3d]"
      style={{ perspective: "1200px" }}
      initial={{ opacity: 0, y: 60, filter: "blur(12px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* rim light no topo */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-px left-[8%] right-[8%] h-px bg-gradient-to-r from-transparent via-white/80 to-transparent"
      />
      {/* barra de janela */}
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-danger/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
        <span className="ml-3 rounded-md bg-white/5 px-3 py-1 text-[10px] text-text-muted">
          app.{brand.name.toLowerCase()}.com.br
        </span>
      </div>

      <div className="flex">
        {/* sidebar */}
        <div className="hidden w-44 shrink-0 flex-col gap-1 border-r border-white/10 p-3 sm:flex">
          {sideItems.map(({ icon: Icon, label, active }) => (
            <div
              key={label}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs ${
                active
                  ? "gradient-primary font-semibold text-white"
                  : "text-text-muted"
              }`}
            >
              <Icon size={14} />
              {label}
            </div>
          ))}
        </div>

        {/* conteúdo */}
        <div className="flex-1 p-4 sm:p-5">
          <div className="mb-4 grid grid-cols-3 gap-3">
            {[
              { label: "Faturamento hoje", value: "R$ 48.720" },
              { label: "Pedidos", value: "312" },
              { label: "Ticket médio", value: "R$ 156" },
            ].map((kpi) => (
              <div key={kpi.label} className="glass p-3">
                <p className="text-[10px] text-text-muted">{kpi.label}</p>
                <p className="mt-1 text-sm font-extrabold sm:text-lg">{kpi.value}</p>
                <p className="mt-1 flex items-center gap-1 text-[10px] text-green-400">
                  <TrendingUp size={10} /> +12%
                </p>
              </div>
            ))}
          </div>

          <div className="glass p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="flex items-center gap-2 text-xs font-semibold text-white/80">
                <BarChart3 size={14} className="text-accent-blue" />
                Vendas — últimos 12 dias
              </p>
              <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-text-muted">
                Tempo real
              </span>
            </div>
            <div className="flex h-28 items-end gap-1.5 sm:gap-2">
              {bars.map((h, i) => (
                <div
                  key={i}
                  className="gradient-primary flex-1 rounded-t-md opacity-80"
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
