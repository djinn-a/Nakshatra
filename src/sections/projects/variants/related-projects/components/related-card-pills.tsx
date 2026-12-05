// Single responsibility: Frosted-glass top-right category & status pills inside card bounds.

interface RelatedCardPillsProps {
  readonly pills: readonly string[];
}

export function RelatedCardPills({ pills }: RelatedCardPillsProps) {
  if (pills.length === 0) return null;

  return (
    <div className="pointer-events-none absolute top-3 right-3 z-30 flex flex-wrap justify-end gap-1.5 sm:top-6 sm:right-6 sm:gap-2">
      {pills.map((label) => (
        <span
          key={label}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/35 px-2.5 py-1 font-(family-name:--font-dm-sans) text-[10px] leading-[14px] font-medium tracking-wide text-white/95 backdrop-blur-md sm:px-3.5 sm:py-1.5 sm:text-[12px] sm:leading-[16px]"
        >
          <span aria-hidden="true" className="size-1.5 rounded-full bg-white/80" />
          {label}
        </span>
      ))}
    </div>
  );
}
