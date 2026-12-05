// Single responsibility: Editorial heading header for the Related Projects variant.

interface RelatedHeaderProps {
  readonly heading: string;
}

export function RelatedHeader({ heading }: RelatedHeaderProps) {
  return (
    <header className="flex w-full max-w-[514px] flex-col items-center justify-between gap-4 text-center lg:items-start lg:text-left">
      <h2 className="font-(family-name:--font-playfair) text-[20px] leading-[28px] font-bold text-[var(--rp-heading)] transition-colors duration-300 sm:text-[48px] sm:leading-[68px] sm:font-semibold">
        {heading}
      </h2>
    </header>
  );
}
