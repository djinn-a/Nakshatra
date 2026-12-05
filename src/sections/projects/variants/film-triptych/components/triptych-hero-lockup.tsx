// Single responsibility: Editorial Playfair Display typographic wordmark lockup and gold-dot tagline row.

import type { TriptychCardSpec } from "../constants/triptych.types";
import { TriptychBeat } from "./triptych-beat";

export interface TriptychHeroLockupProps {
  readonly spec: TriptychCardSpec;
  readonly in0: number;
}

export function TriptychHeroLockup({ spec, in0 }: Readonly<TriptychHeroLockupProps>) {
  const isCentered = Boolean(spec.isCentered);

  return (
    <TriptychBeat
      motion="inSettle"
      r={[in0 + 0.5, in0 + 6]}
      className={`flex flex-col items-center gap-2 text-center sm:gap-3 ${isCentered ? "sm:items-center sm:text-center" : "sm:items-start sm:text-left"}`}
    >
      <div className={`flex flex-col ${isCentered ? "items-center" : "items-center sm:items-start"}`}>
        <h3 className="font-(family-name:--font-playfair) text-3xl leading-tight font-semibold tracking-tight text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.55)] sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
          {spec.wordmarkTitle}
        </h3>
        <span className="mt-1 font-(family-name:--font-dm-sans) text-[10px] font-medium tracking-[0.34em] text-[#E5B869] uppercase sm:text-xs">
          {spec.wordmarkSub}
        </span>
      </div>
      {spec.taglineWords && (
        <div className="flex items-center justify-center gap-2.5 pt-0.5 font-(family-name:--font-playfair) text-[10.5px] tracking-[0.28em] text-white/95 uppercase sm:gap-4 sm:text-xs">
          <span aria-hidden="true" className={`h-px w-6 bg-[#D8A44C]/80 sm:w-10 ${isCentered ? "block" : "sm:hidden"}`} />
          <span>{spec.taglineWords[0]}</span><span aria-hidden="true" className="size-1.5 rounded-full bg-[#D8A44C]" />
          <span>{spec.taglineWords[1]}</span><span aria-hidden="true" className="size-1.5 rounded-full bg-[#D8A44C]" />
          <span>{spec.taglineWords[2]}</span>
          <span aria-hidden="true" className={`h-px w-6 bg-[#D8A44C]/80 sm:w-10 ${isCentered ? "block" : "sm:hidden"}`} />
        </div>
      )}
    </TriptychBeat>
  );
}
