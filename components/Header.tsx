"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { btnPrimary, links } from "@/lib/ui";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-on-graphite/10 bg-graphite/95 backdrop-blur">
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 lg:h-28">
        <a href="#inicio" aria-label="Snell">
          <img src="/snell-logo-full.webp" alt="Snell" width={900} height={381} fetchPriority="high" className="h-12 w-auto lg:h-24" />
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map(([l, h]) => (
            <a key={h} href={h} className="text-sm font-medium text-on-graphite-muted transition hover:text-primary">
              {l}
            </a>
          ))}
          <a href="#contacto" className={`${btnPrimary} px-5 py-2 text-sm`}>
            Contáctanos
          </a>
        </div>
        <button
          className="text-on-graphite md:hidden"
          aria-label="Menú"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="flex flex-col gap-4 border-t border-on-graphite/10 px-5 py-5 md:hidden">
          {links.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="text-on-graphite">
              {l}
            </a>
          ))}
          <a href="#contacto" onClick={() => setOpen(false)} className={btnPrimary}>
            Contáctanos
          </a>
        </div>
      )}
    </header>
  );
}
