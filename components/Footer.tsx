import Link from "next/link";
import { navItems } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-ink py-12 text-white">
      <div className="section-shell">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-start">
          <div>
            <Link className="flex items-center gap-2 font-bold" href="#">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-white text-sm text-ink">
                SP
              </span>
              <span>StudyPilot AI</span>
            </Link>
            <p className="mt-4 max-w-md leading-7 text-slate-300">
              A modern AI study assistant for planning, notes, quizzes, and
              focused review.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-bold text-white">Product</h3>
              <div className="mt-3 grid gap-2">
                {navItems.map((item) => (
                  <Link
                    className="text-sm text-slate-300 transition hover:text-white"
                    href={item.href}
                    key={item.href}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Company</h3>
              <div className="mt-3 grid gap-2 text-sm text-slate-300">
                <Link className="transition hover:text-white" href="#">
                  About
                </Link>
                <Link className="transition hover:text-white" href="#">
                  Privacy
                </Link>
                <Link className="transition hover:text-white" href="#">
                  Terms
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-slate-400">
          Copyright © 2026 StudyPilot AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
