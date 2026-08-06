import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { brand, footer } from "@/data/content";
import Reveal from "./Reveal";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden pt-24">
      {/* linha de luz no topo do footer */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-[10%] right-[10%] top-0 h-px bg-gradient-to-r from-transparent via-violet-400/50 to-transparent"
      />
      <div className="wrap">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.2fr_2fr]">
          {/* banner parceiro */}
          <Reveal>
            <div className="card-accent p-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
                <ShieldCheck size={13} />
                {footer.partnerBadge}
              </span>
              <h3 className="mt-4 text-2xl font-extrabold text-white">
                {footer.partnerTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                {footer.partnerText}
              </p>
            </div>
          </Reveal>

          {/* colunas de links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footer.columns.map((col, i) => (
              <Reveal key={col.title} delay={i * 0.08}>
                <p className="text-sm font-extrabold uppercase tracking-widest text-white">
                  {col.title}
                </p>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-text-muted transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 py-8 sm:flex-row">
          <Image
            src="/brand/logo-white.png"
            alt={brand.name}
            width={1322}
            height={106}
            className="h-4 w-auto"
          />
          <p className="text-xs text-text-muted">{footer.companyInfo}</p>
        </div>
      </div>

      {/* marca d'água gigante */}
      <div
        aria-hidden
        className="pointer-events-none select-none overflow-hidden text-center"
      >
        <span className="block translate-y-[22%] bg-gradient-to-b from-violet-300/15 via-white/[0.05] to-transparent bg-clip-text text-[18vw] font-extrabold leading-none tracking-tighter text-transparent">
          {footer.watermark}
        </span>
      </div>
    </footer>
  );
}
