// Single responsibility: Scrim-backed dark Proven Expertise stat card in the Bento Grid.

import type { BentoExpertiseCardData } from "../constants/bento-defaults";

export interface ProvenExpertiseCardProps {
  readonly card: BentoExpertiseCardData;
}

export function ProvenExpertiseCard({ card }: ProvenExpertiseCardProps) {
  return (
    <article className="relative col-span-1 col-start-1 row-start-3 min-h-[126px] overflow-hidden rounded-2xl bg-[#011D46] md:col-span-4 md:col-start-1 md:row-start-3 md:min-h-[220px] lg:min-h-[265px] lg:rounded-3xl">
      {card.backgroundImage && (
        <img
          src={card.backgroundImage}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#011D46]/85 via-[#011D46]/55 to-[#011D46]/25"
      />
      <div className="relative z-10 flex h-full flex-col justify-end gap-2 px-3 pb-3 pt-3 md:justify-between md:gap-0 md:p-5 lg:justify-start lg:gap-3 lg:p-8">
        <h3 className="text-base font-bold leading-6 text-white lg:text-[32px] lg:leading-10">{card.title}</h3>
        <p className="text-[10px] font-normal leading-[14px] text-white/95 md:text-xs md:leading-4 lg:text-xl lg:leading-8">
          {card.description}
        </p>
      </div>
    </article>
  );
}
