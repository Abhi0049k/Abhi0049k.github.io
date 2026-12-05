import { STACK_CATEGORIES } from "@/lib/content";

const CATEGORY_STYLES: Record<
  string,
  { dot: string; pill: string }
> = {
  violet: {
    dot: "bg-violet",
    pill: "text-ink border-violet/35 hover:bg-violet hover:text-paper hover:border-violet",
  },
  coral: {
    dot: "bg-coral",
    pill: "text-ink border-coral/35 hover:bg-coral hover:text-paper hover:border-coral",
  },
  lime: {
    dot: "bg-lime border border-ink/20",
    pill: "text-ink border-ink/25 hover:bg-panel hover:text-lime hover:border-panel",
  },
  sun: {
    dot: "bg-sun",
    pill: "text-ink border-accent-amber/40 hover:bg-panel hover:text-sun hover:border-panel",
  },
};

export default function Stack() {
  return (
    <section
      id="stack"
      className="bg-paper-dim py-14 sm:py-20 lg:py-24 scroll-mt-16 sm:scroll-mt-[72px] border-y border-ink/10 reveal overflow-hidden texture-light"
    >
      <div className="w-full max-w-maxw mx-auto px-4 xs:px-[18px] sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-[640px]">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-[2px] bg-lime border border-ink/20" />
              <span className="font-mono font-medium text-xs sm:text-[13px] uppercase tracking-[0.08em] text-ink/60">
                Toolkit · runtime
              </span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[clamp(1.875rem,3.5vw,2.75rem)] tracking-display leading-[1] text-ink break-words">
              What&apos;s actually running under the hood.
            </h2>
          </div>
          <p className="font-sans italic text-sm sm:text-[15px] text-ink/60 md:max-w-[240px] md:text-right shrink-0 pb-1">
            Picked per project, not per trend.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {STACK_CATEGORIES.map((category, idx) => {
            const style = CATEGORY_STYLES[category.colorType] || CATEGORY_STYLES.violet;
            const isFullWidth = idx === STACK_CATEGORIES.length - 1 && STACK_CATEGORIES.length % 2 === 1;

            return (
              <div
                key={category.id}
                className={`bg-paper/90 border border-ink/15 rounded-[4px] p-5 sm:p-6 flex flex-col gap-4 ${
                  isFullWidth ? "md:col-span-2" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-ink/10">
                  <div className="flex items-center gap-2.5">
                    <span className={`w-2 h-2 rounded-[2px] shrink-0 ${style.dot}`} />
                    <h3 className="font-mono font-semibold text-xs sm:text-[13px] uppercase tracking-[0.08em] text-ink">
                      {category.label}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-ink/60">
                    {String(category.items.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className={`font-mono font-medium text-xs uppercase tracking-[0.04em] px-3 py-1.5 rounded-[3px] bg-paper border transition-all hover:-translate-y-0.5 max-w-full break-words ${style.pill}`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
