// Single responsibility: Mobile-only carousel Prev/Next circular controls and live index counter.

interface RelatedMobileNavProps {
  readonly activeIndex: number;
  readonly total: number;
  readonly onNavigate: (index: number) => void;
}

function NavArrow({ direction }: { readonly direction: "left" | "right" }) {
  return (
    <svg aria-hidden="true" width="8" height="7" viewBox="0 0 8 7" fill="none" className={direction === "left" ? "rotate-180" : undefined}>
      <path d="m1 0.5 5 3-5 3" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function RelatedMobileNav({ activeIndex, total, onNavigate }: RelatedMobileNavProps) {
  return (
    <nav aria-label="Explore other projects" className="relative flex w-full items-center justify-between md:hidden">
      {(["left", "right"] as const).map((direction) => {
        const disabled = direction === "left" ? activeIndex === 0 : activeIndex === total - 1;
        return (
          <button
            key={direction}
            type="button"
            aria-label={direction === "left" ? "Previous project" : "Next project"}
            disabled={disabled}
            onClick={() => onNavigate(activeIndex + (direction === "left" ? -1 : 1))}
            className={`flex size-8 shrink-0 items-center justify-center rounded-full border border-[var(--rp-accent)] p-2 transition-colors duration-200 ${
              disabled
                ? "bg-transparent text-[var(--rp-accent)] opacity-60"
                : "bg-[var(--rp-accent)] text-[var(--rp-cta-text)]"
            }`}
          >
            <NavArrow direction={direction} />
          </button>
        );
      })}
      <span
        aria-live="polite"
        aria-atomic="true"
        className="absolute left-1/2 -translate-x-1/2 font-(family-name:--font-dm-sans) text-[12px] leading-[16px] text-[var(--rp-counter)] transition-colors duration-300"
      >
        {activeIndex + 1} / {total}
      </span>
    </nav>
  );
}
