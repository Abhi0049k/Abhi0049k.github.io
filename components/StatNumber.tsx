"use client";

import { useEffect, useRef, useState } from "react";

interface StatNumberProps {
  value: string;
  className?: string;
}

const NUMBER_PATTERN = /^(\D*)([\d,]+)(.*)$/;
const DURATION_MS = 1400;

export default function StatNumber({ value, className = "" }: StatNumberProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [displayValue, setDisplayValue] = useState(value);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimatedRef.current) return;

    const match = value.match(NUMBER_PATTERN);
    if (!match) return;

    const [, prefix, numStr, suffix] = match;
    const target = parseInt(numStr.replace(/,/g, ""), 10);
    if (Number.isNaN(target)) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplayValue(value);
      hasAnimatedRef.current = true;
      return;
    }

    let rafId: number | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimatedRef.current) {
            hasAnimatedRef.current = true;
            observer.disconnect();

            const startTime = performance.now();
            const tick = (now: number) => {
              const elapsed = now - startTime;
              const progress = Math.min(1, elapsed / DURATION_MS);
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = Math.round(eased * target);
              setDisplayValue(
                `${prefix}${current.toLocaleString("en-US")}${suffix}`
              );

              if (progress < 1) {
                rafId = requestAnimationFrame(tick);
              } else {
                setDisplayValue(value);
              }
            };

            setDisplayValue(`${prefix}0${suffix}`);
            rafId = requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [value]);

  return (
    <span ref={ref} aria-label={value} className={`tabular-nums ${className}`}>
      {displayValue}
    </span>
  );
}
