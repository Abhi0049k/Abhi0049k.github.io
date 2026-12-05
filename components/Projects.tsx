import ProjectRow from "./ProjectRow";
import { FEATURED_PROJECT, PROJECTS_DATA } from "@/lib/content";

export default function Projects() {
  return (
    <section
      id="work"
      className="pt-14 sm:pt-24 lg:pt-28 pb-4 sm:pb-8 scroll-mt-16 sm:scroll-mt-[72px] reveal"
    >
      <div className="w-full max-w-maxw mx-auto px-4 xs:px-[18px] sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-[720px]">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-[2px] bg-coral" />
              <span className="font-mono font-medium text-xs sm:text-[13px] uppercase tracking-[0.08em] text-ink/60">
                Work · index
              </span>
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-[clamp(2.25rem,5vw,4rem)] tracking-display leading-[0.98] text-ink break-words">
              Things I&apos;ve built to replace the manual version.
            </h2>
          </div>
          <p className="font-sans italic text-sm sm:text-[15px] text-ink/60 md:max-w-[240px] md:text-right shrink-0 pb-1">
            Each one started as a repetitive task someone was doing by hand.
          </p>
        </div>

        {/* Flagship Case Study: Ferry */}
        <article
          aria-label={`${FEATURED_PROJECT.title} — ${FEATURED_PROJECT.subtitle}`}
          className="relative bg-ink text-paper rounded-[4px] p-6 xs:p-7 sm:p-10 mb-10 sm:mb-12 border-l-4 border-lime shadow-hard-violet texture-dark overflow-hidden reveal"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-2.5">
              <span className="font-mono font-semibold text-xs px-2 py-0.5 rounded-[2px] bg-lime text-ink">
                {FEATURED_PROJECT.id}
              </span>
              <span className="font-mono font-medium text-xs uppercase tracking-[0.08em] text-paper/70">
                {FEATURED_PROJECT.eyebrow}
              </span>
            </div>
            <span className="inline-flex items-center gap-2 font-mono font-medium text-[11px] uppercase tracking-[0.08em] text-lime border border-lime/30 bg-lime/10 px-2.5 py-1 rounded-[3px]">
              <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
              Production · Kalvium
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 flex flex-col gap-4 min-w-0">
              <div>
                <h3 className="font-display font-bold text-4xl sm:text-5xl tracking-display leading-none text-paper mb-2">
                  {FEATURED_PROJECT.title}
                </h3>
                <p className="font-mono font-medium text-xs sm:text-sm uppercase tracking-[0.06em] text-coral">
                  {FEATURED_PROJECT.subtitle}
                </p>
              </div>
              <p className="font-sans text-sm sm:text-base leading-relaxed text-paper/80 break-words">
                {FEATURED_PROJECT.desc}
              </p>

              <ul className="list-none flex flex-col gap-3 mt-1">
                {FEATURED_PROJECT.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="font-mono font-semibold text-[11px] text-lime pt-1 shrink-0 select-none">
                      0{idx + 1}
                    </span>
                    <span className="font-sans text-xs sm:text-sm leading-relaxed text-paper/85 min-w-0 break-words">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5 min-w-0">
              <div className="grid grid-cols-2 gap-3">
                {FEATURED_PROJECT.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="border border-paper/15 bg-paper/[0.04] rounded-[3px] p-4 flex flex-col gap-1"
                  >
                    <span className="font-display font-bold text-2xl sm:text-3xl tracking-display leading-none text-lime">
                      {metric.value}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.05em] text-paper/65">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-paper/10">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-paper/45 block mb-2.5">
                  Architecture &amp; Stack
                </span>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {FEATURED_PROJECT.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono font-medium text-[11px] uppercase tracking-[0.05em] text-paper/85 border border-paper/20 rounded-[3px] px-2.5 py-1 bg-paper/[0.06] whitespace-nowrap"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </article>

        <div className="flex flex-col">
          {PROJECTS_DATA.map((project, i) => (
            <ProjectRow key={project.id} project={project} index={i + 2} />
          ))}
        </div>
      </div>
    </section>
  );
}
