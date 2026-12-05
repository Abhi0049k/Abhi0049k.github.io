import {
  ABOUT_CONTENT,
  CERTIFICATIONS_DATA,
  EXPERIENCE_DATA,
} from "@/lib/content";

export default function About() {
  return (
    <section
      id="about"
      className="pt-14 sm:pt-24 lg:pt-28 pb-6 sm:pb-12 scroll-mt-16 sm:scroll-mt-[72px] reveal overflow-hidden"
    >
      <div className="w-full max-w-maxw mx-auto px-4 xs:px-[18px] sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 flex flex-col gap-5 sm:gap-6 min-w-0">
            <div className="flex items-center gap-3 mb-1">
              <span className="w-2 h-2 rounded-[2px] bg-coral" />
              <span className="font-mono font-medium text-xs sm:text-[13px] uppercase tracking-[0.08em] text-ink/60">
                {ABOUT_CONTENT.eyebrow} · profile
              </span>
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-[clamp(2.25rem,4.5vw,3.5rem)] tracking-display leading-[0.98] text-ink break-words">
              {ABOUT_CONTENT.headline}
            </h2>
            {ABOUT_CONTENT.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className="font-sans text-[15px] sm:text-base leading-relaxed text-ink/80 max-w-[560px] break-words"
              >
                {p}
              </p>
            ))}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="border border-ink/15 bg-paper-dim/50 rounded-[4px] p-4 flex flex-col gap-1.5">
                <span className="font-mono font-semibold text-[11px] uppercase tracking-[0.08em] text-violet">
                  Education
                </span>
                <p className="font-display font-bold text-base text-ink leading-snug">
                  {ABOUT_CONTENT.education.degree}
                </p>
                <p className="font-mono text-[11px] text-ink/65">
                  {ABOUT_CONTENT.education.school}
                </p>
                <p className="font-sans text-xs text-ink/60 pt-1 border-t border-ink/10 mt-1">
                  {ABOUT_CONTENT.education.prior}
                </p>
              </div>

              <div className="border border-ink/15 bg-paper-dim/50 rounded-[4px] p-4 flex flex-col gap-1.5">
                <span className="font-mono font-semibold text-[11px] uppercase tracking-[0.08em] text-coral">
                  Open Source
                </span>
                <p className="font-sans text-xs sm:text-[13px] leading-relaxed text-ink/80">
                  {ABOUT_CONTENT.openSourceSummary}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-panel text-on-panel rounded-[4px] p-6 sm:p-8 border-l-4 border-lime shadow-hard-violet max-w-full overflow-hidden">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-on-panel/10">
                <span className="font-mono font-semibold text-xs uppercase tracking-[0.08em] text-lime">
                  Experience · Timeline
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-on-panel/60">
                  <span className="w-2 h-2 rounded-full bg-lime" />
                  2+ yrs
                </span>
              </div>

              <div className="flex flex-col gap-8 relative ml-2 pl-6 border-l border-on-panel/15">
                {EXPERIENCE_DATA.map((exp, idx) => (
                  <div
                    key={`${exp.org}-${exp.period}`}
                    className="relative"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[31px] top-2 w-2.5 h-2.5 rounded-full border-2 border-panel ${
                        idx === 0 ? "bg-lime" : "bg-on-panel/60"
                      }`}
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <h3 className="font-display font-bold text-lg sm:text-xl tracking-display text-on-panel break-words">
                        {exp.role}
                      </h3>
                      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-lime shrink-0">
                        {exp.period}
                      </span>
                    </div>
                    <div className="font-mono font-medium text-xs text-on-panel/60 mb-3">
                      {exp.org} · {exp.location}
                    </div>
                    <ul className="list-none flex flex-col gap-2">
                      {exp.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span className="font-mono font-semibold text-[11px] text-coral pt-0.5 shrink-0 select-none">
                            →
                          </span>
                          <span className="font-sans text-xs sm:text-sm leading-relaxed text-on-panel/85 min-w-0 break-words">
                            {bullet}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Certifications Strip */}
        <div className="mt-10 sm:mt-14 pt-8 border-t border-ink/10">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-2 h-2 rounded-[2px] bg-violet" />
            <span className="font-mono font-medium text-xs uppercase tracking-[0.08em] text-ink/60">
              Certifications &amp; Recognition
            </span>
          </div>
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-3">
            {CERTIFICATIONS_DATA.map((cert) => (
              <div
                key={cert.title}
                className="border border-ink/15 bg-paper rounded-[3px] px-4 py-3 flex flex-col gap-0.5 hover:border-violet/50 transition-colors"
              >
                <span className="font-display font-bold text-sm text-ink leading-snug">
                  {cert.title}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.05em] text-ink/55">
                  {cert.issuer}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
