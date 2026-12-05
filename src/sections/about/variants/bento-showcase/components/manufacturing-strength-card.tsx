// Single responsibility: Theme-adaptive Strength stat card with built-in architectural icon.

import type { BentoStrengthCardData } from "../constants/bento-defaults";

export interface ManufacturingStrengthCardProps {
  readonly card: BentoStrengthCardData;
}

export function ManufacturingStrengthCard({ card }: ManufacturingStrengthCardProps) {
  return (
    <article className="col-span-1 col-start-1 row-start-4 grid min-h-[166px] grid-cols-[32px_1fr] grid-rows-[auto_auto_1fr] gap-x-2 gap-y-2 rounded-2xl border border-(--ab-card-border) bg-(--ab-card-bg) p-2.5 transition-colors duration-300 sm:grid-cols-[40px_1fr] sm:gap-x-3 sm:p-3 md:col-span-4 md:col-start-5 md:row-start-3 md:min-h-[220px] md:p-5 lg:flex lg:min-h-[265px] lg:gap-5 lg:rounded-3xl lg:p-6">
      <div className="col-start-1 row-start-1 flex h-8 w-8 items-center justify-center rounded-xl bg-(--ab-icon-bg) transition-colors duration-300 sm:h-10 sm:w-10 lg:h-12 lg:w-12 lg:shrink-0">
        {card.iconSrc ? (
          <img src={card.iconSrc} alt="" aria-hidden="true" loading="eager" decoding="sync" className="h-full w-full object-contain" />
        ) : (
          <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="h-full w-full text-(--ab-accent)">
            <path d="M14 32V20L24 14L34 20V32H27V25H21V32H14Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      <div className="contents lg:flex lg:min-w-0 lg:flex-col lg:justify-between">
        <span className="col-start-2 row-start-1 self-center text-base font-bold leading-6 text-(--ab-heading) transition-colors duration-300 lg:self-start lg:text-[32px] lg:leading-10">
          {card.stat}
        </span>
        <h3 className="col-span-2 row-start-2 text-sm font-semibold leading-[22px] text-(--ab-heading) transition-colors duration-300 lg:mb-2 lg:text-2xl lg:leading-8">
          {card.subtitle}
        </h3>
        <p className="col-span-2 row-start-3 text-[11px] font-normal leading-[15px] text-(--ab-muted) transition-colors duration-300 lg:text-xl lg:leading-8">
          {card.description}
        </p>
      </div>
    </article>
  );
}
