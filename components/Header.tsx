"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { brand, nav } from "@/data/content";
import css from "./Header.module.css";

/* Faixa laranja de aviso e barra branca, na largura toda.
   Ao rolar, a faixa sai e fica só a barra. */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      {/* a barra é fixa: isto devolve à página a altura da faixa */}
      <div aria-hidden="true" className={css.espaco} />

      <header className={`${css.topo} ${scrolled ? css.semFaixa : ""}`}>
        <p className={css.faixa}>{nav.aviso}</p>

        <div className={css.barra}>
          <div className={css.esquerda}>
            <a href="/#hero" className={css.logo}>
              <Image
                src="/brand/nowzecom-lockup-tinta.svg"
                alt={brand.name}
                width={664}
                height={160}
                priority
                unoptimized
              />
            </a>
            <nav className={css.links}>
              {nav.links.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className={css.acoes}>
            <a href={nav.loginHref} className={css.entrar}>
              {nav.loginLabel}
            </a>
            <a href={nav.ctaHref} className="btn btn-sm btn-primary">
              {nav.ctaLabel}
            </a>
            <button
              type="button"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className={css.menu}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {open && (
          <div className={css.painel}>
            <nav>
              {nav.links.map((link) => (
                <a key={link.href} href={link.href} onClick={close}>
                  {link.label}
                </a>
              ))}
            </nav>
            <div className={css.painelAcoes}>
              <a href={nav.ctaHref} onClick={close} className="btn btn-lg btn-primary">
                {nav.ctaLabel}
              </a>
              <a href={nav.loginHref} onClick={close} className="btn btn-lg btn-ghost">
                {nav.loginLabel}
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
