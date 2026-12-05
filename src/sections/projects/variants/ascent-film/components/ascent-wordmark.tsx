// Single responsibility: Luxury Playfair Display typographic wordmark overlay with gold hairline divider.

import type { AscentRange } from "../constants/ascent-timelines";
import { AscentBeat } from "./ascent-beat";

export interface AscentWordmarkProps {
  readonly title: string;
  readonly subtitle: string;
  readonly r: AscentRange;
  readonly o?: AscentRange;
  readonly centered?: boolean;
}

export function AscentWordmark({ title, subtitle, r, o, centered = true }: AscentWordmarkProps) {
  return (
    <AscentBeat
      in="settle"
      r={r}
      out={o ? "fade" : undefined}
      o={o}
      className={centered ? "pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center" : "flex flex-col items-center text-center"}
    >
      <div className="flex flex-col items-center gap-2 rounded-2xl bg-black/28 px-7 py-5 backdrop-blur-[2px]">
        <span className="font-(family-name:--font-playfair) text-3xl tracking-[0.14em] text-[#F5F2EA] uppercase sm:text-5xl lg:text-6xl">
          {title}
        </span>
        <span className="h-px w-20 bg-[#E7C27A]/70" />
        <span className="font-(family-name:--font-dm-sans) text-[10px] font-semibold tracking-[0.34em] text-[#F3DCA6] uppercase sm:text-xs">
          {subtitle}
        </span>
      </div>
    </AscentBeat>
  );
}
