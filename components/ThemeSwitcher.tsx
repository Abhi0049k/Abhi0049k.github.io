"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Palette } from "lucide-react";

export const THEMES = [
  { id: "violet", label: "Violet Lab", mode: "Light", swatch: ["#FAF8FF", "#5B2EFF", "#FF5A3C", "#C6FF4D"] },
  { id: "midnight", label: "Midnight", mode: "Dark", swatch: ["#0E0C16", "#8F73FF", "#FF7A5C", "#C6FF4D"] },
  { id: "terminal", label: "Terminal", mode: "Dark", swatch: ["#080D09", "#3DDC84", "#FFB000", "#7CFF6B"] },
  { id: "sunset", label: "Sunset", mode: "Light", swatch: ["#FFF8F0", "#D6336C", "#F76707", "#FFD43B"] },
  { id: "ocean", label: "Ocean", mode: "Light", swatch: ["#F4FAFF", "#0A6CFF", "#FF6B6B", "#2EE6C5"] },
] as const;

export default function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<string>("violet");
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTheme(document.documentElement.getAttribute("data-theme") || "violet");
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const apply = (id: string, bg: string) => {
    document.documentElement.setAttribute("data-theme", id);
    try {
      localStorage.setItem("theme", id);
    } catch {
      /* storage unavailable: theme still applies for this visit */
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", bg);
    setTheme(id);
    setOpen(false);
  };

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        aria-label="Change color theme"
        aria-expanded={open}
        aria-controls="theme-menu"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center justify-center w-11 h-11 rounded-sm border border-ink/15 text-ink hover:border-ink hover:bg-paper-dim transition-colors"
      >
        <Palette className="w-5 h-5" />
      </button>

      <div
        id="theme-menu"
        role="radiogroup"
        aria-label="Color theme"
        className={`${open ? "" : "hidden"} absolute right-0 top-full mt-3 w-60 bg-paper border border-ink/20 rounded-[4px] shadow-hard p-1.5 z-50`}
      >
        {THEMES.map((t) => {
          const active = theme === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={active}
              data-theme-option={t.id}
              data-bg={t.swatch[0]}
              onClick={() => apply(t.id, t.swatch[0])}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-[3px] text-left transition-colors min-h-[44px] ${
                active ? "bg-paper-dim" : "hover:bg-paper-dim"
              }`}
            >
              <span aria-hidden="true" className="flex shrink-0 -space-x-1.5">
                {t.swatch.map((c) => (
                  <span
                    key={c}
                    className="w-4 h-4 rounded-full border border-ink/25"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </span>
              <span className="flex flex-col min-w-0 flex-1">
                <span className="font-display font-bold text-sm text-ink leading-tight">{t.label}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink/55">{t.mode}</span>
              </span>
              {active && <Check className="w-4 h-4 text-violet shrink-0" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
