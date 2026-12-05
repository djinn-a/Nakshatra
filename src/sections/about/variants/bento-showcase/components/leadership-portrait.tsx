// Single responsibility: Tall 2-row architectural portrait tile with desktop/tablet overlaid Slingshot CTA.

import { CtaSlingshotButton } from "./cta-slingshot-button";

export interface LeadershipPortraitProps {
  readonly src: string;
  readonly ctaText?: string;
  readonly ctaLink?: string;
}

export function LeadershipPortrait({ src, ctaText, ctaLink }: LeadershipPortraitProps) {
  return (
    <div className="relative col-span-1 col-start-2 row-span-2 row-start-3 min-h-[308px] overflow-hidden rounded-2xl bg-(--ab-surface) transition-colors duration-300 md:col-span-4 md:col-start-9 md:row-span-2 md:row-start-2 md:min-h-0 lg:rounded-3xl">
      <img
        src={src}
        alt="Signature hillside residence portrait"
        loading="eager"
        decoding="sync"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/25" />
      {ctaText && ctaLink && (
        <div className="absolute inset-x-3 bottom-3 z-10 hidden md:flex lg:inset-x-4 lg:bottom-4">
          <CtaSlingshotButton href={ctaLink}>{ctaText}</CtaSlingshotButton>
        </div>
      )}
    </div>
  );
}
