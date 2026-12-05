"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/content";
import ThemeSwitcher from "./ThemeSwitcher";

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 8);
      if (scrollY < 200) {
        setActiveHref("");
      }
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      setProgress(nextProgress);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.replace(/^#/, ""));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 200) {
          setActiveHref("");
          return;
        }
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: "-30% 0px -60% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-50 bg-paper/95 backdrop-blur-md border-b border-ink/10 pt-[env(safe-area-inset-top,0px)] transition-shadow duration-200 ${
        scrolled ? "shadow-[0_6px_24px_-12px_rgb(var(--c-ink)/0.25)]" : ""
      }`}
    >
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
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 lg:gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative py-1 font-mono font-medium text-[13px] uppercase tracking-[0.06em] transition-colors whitespace-nowrap after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-coral after:origin-left after:transition-transform after:duration-200 ${
                    isActive
                      ? "text-ink after:scale-x-100"
                      : "text-ink/70 hover:text-ink after:scale-x-0 hover:after:scale-x-100"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="font-mono font-semibold text-xs sm:text-[13px] uppercase tracking-[0.06em] bg-ink text-paper px-3.5 py-2.5 sm:px-5 sm:py-2.5 rounded-sm hover:bg-coral transition-colors inline-flex items-center justify-center min-h-[44px] whitespace-nowrap"
          >
            Get in touch
          </Link>

          <ThemeSwitcher />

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
          className="md:hidden border-t border-ink/10 bg-paper px-4 xs:px-[18px] py-4 flex flex-col gap-1 animate-in fade-in slide-in-from-top-2 duration-200"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`font-mono font-medium text-xs uppercase tracking-[0.08em] px-3 py-3 rounded-sm transition-colors ${
                  isActive
                    ? "text-ink bg-paper-dim border-l-2 border-coral"
                    : "text-ink/80 hover:text-ink hover:bg-paper-dim"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 bottom-0 h-[3px] bg-gradient-to-r from-violet via-coral to-lime origin-left"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  );
}
