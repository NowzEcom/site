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
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
      <div
        className={`surface-brand mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-5 py-3 transition-shadow duration-300 sm:rounded-full sm:px-6 ${
          scrolled
            ? "shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_14px_50px_rgba(76,29,149,0.55)]"
            : ""
        }`}
      >
        <a href="/#hero" className="flex items-center">
          <Image
            src="/brand/logo-white.png"
            alt={brand.name}
            width={1322}
            height={106}
            priority
            className="h-[15px] w-auto sm:h-[17px]"
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/80 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href={nav.loginHref} className="btn btn-sm btn-glass">
            {nav.loginLabel}
          </a>
          <a href={nav.ctaHref} className="btn btn-sm btn-white">
            {nav.ctaLabel}
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="text-white md:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="surface-brand mx-auto mt-2 max-w-6xl rounded-2xl p-5 md:hidden">
          <nav className="flex flex-col gap-4">
            {nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-white/85 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-3">
              <a
                href={nav.loginHref}
                onClick={() => setOpen(false)}
                className="btn btn-sm btn-glass"
              >
                {nav.loginLabel}
              </a>
              <a
                href={nav.ctaHref}
                onClick={() => setOpen(false)}
                className="btn btn-sm btn-white"
              >
                {nav.ctaLabel}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
