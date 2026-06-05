"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { navItems } from "@/lib/constants";
import { Button } from "./Button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-white/80 shadow-sm shadow-slate-900/5 backdrop-blur-xl">
      <nav className="section-shell flex min-h-16 items-center justify-between gap-4">
        <Link className="flex items-center gap-2 font-bold text-ink" href="#hero">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-ocean via-violet to-mint text-sm text-white shadow-lg shadow-blue-600/20">
            SP
          </span>
          <span>StudyPilot AI</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <Link
              className="rounded-lg px-2 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-ink"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:block">
          <Button href="#hero">Try for free</Button>
        </div>

        <button
          aria-label="Toggle navigation menu"
          className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white shadow-sm md:hidden"
          onClick={() => setIsOpen((value) => !value)}
          type="button"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {isOpen ? (
        <div className="border-t border-slate-200 bg-white/95 shadow-lg backdrop-blur-xl md:hidden">
          <div className="section-shell flex flex-col gap-2 py-4">
            {navItems.map((item) => (
              <Link
                className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50"
                href={item.href}
                key={item.href}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button className="mt-2 w-full" href="#hero">
              Try for free
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
