import { STACK_CATEGORIES } from "@/lib/content";

export default function Marquee() {
  const items = STACK_CATEGORIES.flatMap((category) => category.items);

  return (
    <div
      role="region"
      aria-label="Technologies I work with"
      className="group border-y border-ink/10 bg-paper py-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]"
    >
      <div className="flex w-max">
        <ul className="flex shrink-0 items-center gap-6 pr-6 animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-center gap-6 font-mono font-medium text-xs sm:text-[13px] uppercase tracking-[0.06em] text-ink/70 whitespace-nowrap"
            >
              <span>{item}</span>
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-[1px] bg-coral shrink-0"
              />
            </li>
          ))}
        </ul>

        <ul
          aria-hidden="true"
          className="flex shrink-0 items-center gap-6 pr-6 animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none"
        >
          {items.map((item) => (
            <li
              key={`dup-${item}`}
              className="flex items-center gap-6 font-mono font-medium text-xs sm:text-[13px] uppercase tracking-[0.06em] text-ink/70 whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rounded-[1px] bg-coral shrink-0" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
