"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/content";

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 left-0 right-0 z-50 bg-paper/95 backdrop-blur-md border-b border-ink/10 pt-[env(safe-area-inset-top,0px)]">
      <div className="w-full max-w-maxw mx-auto h-16 sm:h-[72px] px-4 xs:px-[18px] sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <Link
          href="#"
          onClick={() => setMenuOpen(false)}
          className="font-display font-bold text-xl sm:text-2xl tracking-display text-ink shrink-0 group"
        >
          Mangalam<span className="text-coral">.</span>
          <span className="inline-block w-2 h-2 ml-1 -mb-0.5 rounded-full bg-lime group-hover:bg-coral transition-colors align-middle" />
        </Link>

        <div className="flex items-center gap-3 sm:gap-7 shrink-0">
          <nav aria-label="Primary" className="hidden md:flex items-center gap-6 lg:gap-7">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-mono font-medium text-[13px] uppercase tracking-[0.06em] text-ink/70 hover:text-ink transition-colors whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="font-mono font-semibold text-xs sm:text-[13px] uppercase tracking-[0.06em] bg-ink text-paper px-3.5 py-2.5 sm:px-5 sm:py-2.5 rounded-sm hover:bg-coral transition-colors inline-flex items-center justify-center min-h-[44px] whitespace-nowrap"
          >
            Get in touch
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-ink/15 text-ink hover:border-ink hover:bg-paper-dim transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="md:hidden border-t border-ink/10 bg-paper px-4 xs:px-[18px] py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-mono font-medium text-xs uppercase tracking-[0.08em] text-ink/80 hover:text-ink hover:bg-paper-dim px-3 py-3 rounded-sm transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
