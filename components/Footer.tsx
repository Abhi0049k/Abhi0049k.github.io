import { CONTACT_CONTENT, FOOTER_CONTENT, NAV_LINKS } from "@/lib/content";

export default function Footer() {
  const socials = [
    { label: "GitHub", href: CONTACT_CONTENT.githubUrl },
    { label: "LinkedIn", href: CONTACT_CONTENT.linkedinUrl },
    { label: "Email", href: `mailto:${CONTACT_CONTENT.email}` },
  ];
  const linkClass =
    "font-mono font-medium text-[12px] uppercase tracking-[0.06em] text-ink/65 hover:text-ink transition-colors underline-offset-4 hover:underline decoration-coral decoration-2";

  return (
    <footer className="border-t border-line pt-10 pb-6 sm:pt-12 sm:pb-8 bg-paper overflow-hidden">
      <div className="w-full max-w-maxw mx-auto px-4 xs:px-[18px] sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 pb-8 border-b border-ink/10">
          <div>
            <a
              href="#"
              className="font-display font-bold text-2xl tracking-display text-ink inline-block"
            >
              Mangalam<span className="text-coral">.</span>
            </a>
            <p className="mt-2 font-sans text-sm text-ink/65 max-w-[260px]">
              I turn manual work into systems that run themselves.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-2.5">
            <span className="font-mono font-semibold text-[11px] uppercase tracking-[0.08em] text-ink/50">
              Sections
            </span>
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className={linkClass}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-2.5">
            <span className="font-mono font-semibold text-[11px] uppercase tracking-[0.08em] text-ink/50">
              Elsewhere
            </span>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                {...(s.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={linkClass}
              >
                {s.label} ↗
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="font-sans text-xs sm:text-sm text-ink/60 break-words">
            {FOOTER_CONTENT.copyright}
          </div>
          <div className="font-mono font-medium text-[11px] sm:text-xs uppercase tracking-[0.06em] text-ink/60 break-words">
            {FOOTER_CONTENT.tagline}
          </div>
        </div>
      </div>
    </footer>
  );
}
