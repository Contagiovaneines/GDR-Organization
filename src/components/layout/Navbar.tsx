"use client";

import { useState } from "react";
import { navItems } from "@/data/site";
import { ArrowIcon } from "@/components/ui/ArrowIcon";

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-5">
      <div className="glass mx-auto flex max-w-[1180px] items-center justify-between rounded-full px-4 py-3 md:px-5">
        <a href="#topo" className="flex items-center gap-2.5 font-semibold tracking-[-0.04em]" aria-label="GDR - início">
          <span className="relative grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-[11px]">G</span>
          <span className="text-[15px]">GDR</span>
        </a>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Navegação principal">
          {navItems.map((item) => <a key={item.href} href={item.href} className="text-xs font-medium text-white/55 transition hover:text-white">{item.label}</a>)}
        </nav>
        <a href="#contato" className="group hidden items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black md:flex">
          Falar com a GDR <ArrowIcon className="h-3.5 w-3.5 transition-transform group-hover:rotate-45" />
        </a>
        <button onClick={() => setOpen((value) => !value)} className="grid h-9 w-9 place-items-center rounded-full border border-white/10 md:hidden" aria-expanded={open} aria-label="Abrir menu">
          <span className="text-sm">{open ? "×" : "≡"}</span>
        </button>
      </div>
      {open && (
        <div className="glass mx-auto mt-2 max-w-[1180px] rounded-[24px] p-4 md:hidden">
          <nav className="grid gap-1">
            {navItems.map((item) => <a onClick={() => setOpen(false)} key={item.href} href={item.href} className="rounded-xl px-3 py-3 text-sm text-white/70 hover:bg-white/5 hover:text-white">{item.label}</a>)}
            <a onClick={() => setOpen(false)} href="#contato" className="mt-2 rounded-xl bg-white px-3 py-3 text-center text-sm font-semibold text-black">Falar com a GDR</a>
          </nav>
        </div>
      )}
    </header>
  );
}
