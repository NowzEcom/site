"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { brand, nav } from "@/data/content";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    /* barra preta flutuante: descola do topo e encolhe um pouco ao rolar */
    <header className="fixed inset-x-0 top-3 z-50 px-4 sm:top-4 sm:px-6">
      <div
        className={`surface-dark floating-bar mx-auto flex max-w-[1120px] items-center justify-between border px-4 transition-all duration-300 sm:px-5 ${
          scrolled
            ? "h-14 border-white/12 bg-ink/95 backdrop-blur"
            : "h-16 border-transparent"
        }`}
      >
        <a href="/#hero" className="flex items-center">
          <Image
            src="/brand/nowzecom-lockup-light.svg"
            alt={brand.name}
            width={664}
            height={160}
            priority
            unoptimized
            className="h-7 w-auto sm:h-8"
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          {nav.loginHref && (
            <a
              href={nav.loginHref}
              className="text-sm text-white transition-colors hover:text-accent"
            >
              {nav.loginLabel}
            </a>
          )}
          {/* sobre preto a laranja tem contraste de sobra e pode liderar */}
          <a href={nav.ctaHref} className="btn btn-sm btn-accent">
            {nav.ctaLabel}
          </a>
        </div>

        {/* mobile: só o hambúrguer. O CTA saiu da barra e virou botão
            dentro do menu, onde tem largura para respirar. */}
        <div className="flex items-center md:hidden">
          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            /* o ícone tem 22px, mas a área de toque precisa ter 44:
               o -mr-2 devolve o espaço extra para não deslocar a barra */
            className="-mr-2 flex h-11 w-11 items-center justify-center text-white"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="surface-dark floating-bar mx-auto mt-2 max-w-[1120px] border border-white/12 md:hidden">
          <nav className="flex flex-col gap-4 p-5">
            {nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-base text-white hover:text-accent"
              >
                {link.label}
              </a>
            ))}
            {/* ações, separadas da navegação por um filete.
                btn-md dá 44px de altura — o alvo de toque que os
                links de 24px do menu não tinham. */}
            <div className="mt-1 flex flex-col gap-2.5 border-t border-white/12 pt-4">
              <a
                href={nav.ctaHref}
                onClick={() => setOpen(false)}
                className="btn btn-md btn-accent w-full"
              >
                {nav.ctaLabel}
              </a>
              {nav.loginHref && (
                <a
                  href={nav.loginHref}
                  onClick={() => setOpen(false)}
                  className="btn btn-md btn-glass w-full"
                >
                  {nav.loginLabel}
                </a>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
