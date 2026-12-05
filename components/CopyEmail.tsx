"use client";

import { useEffect, useRef, useState } from "react";

interface CopyEmailProps {
  email: string;
}

export default function CopyEmail({ email }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className="mt-5 inline-flex items-center justify-center gap-2.5 font-mono text-xs text-on-panel/65 hover:text-lime transition-colors min-h-[44px] px-3 tracking-[0.04em]"
    >
      <span>{email}</span>
      <span className="border border-on-panel/25 rounded-[2px] px-2 py-0.5 text-[11px] uppercase tracking-[0.06em]">
        {copied ? "Copied ✓" : "Copy"}
      </span>
    </button>
  );
}
