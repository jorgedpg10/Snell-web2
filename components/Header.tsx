"use client";

import { useState } from "react";
import { nav } from "@/lib/site";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-ink/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#inicio" aria-label="Snell, ir al inicio">
          <Logo />
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-mute transition hover:text-snow">
              {n.label}
            </a>
          ))}
          <a href="#contacto" className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-ink transition hover:bg-brand-2 hover:text-snow">
            Contáctanos
          </a>
        </nav>
        <button
          type="button"
          className="rounded-lg p-2 text-snow md:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="menu-movil"
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav id="menu-movil" aria-label="Móvil" className="border-t border-line/60 bg-ink px-4 pb-4 md:hidden">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-3 text-mute hover:text-snow">
              {n.label}
            </a>
          ))}
          <a href="#contacto" onClick={() => setOpen(false)} className="mt-2 block rounded-full bg-brand px-5 py-3 text-center font-semibold text-ink">
            Contáctanos
          </a>
        </nav>
      )}
    </header>
  );
}
