// Single responsibility: Top-right architectural dimension pill overlay for Ascent split chapters.

import type { AscentRange } from "../constants/ascent-timelines";
import { AscentBeat } from "./ascent-beat";

export interface AscentDimensionOverlayProps {
  readonly tag: string;
  readonly title: string;
  readonly range: { readonly in: AscentRange; readonly out: AscentRange };
}

export function AscentDimensionOverlay({ tag, title, range }: AscentDimensionOverlayProps) {
  return (
    <AscentBeat
      in="fade"
      r={range.in}
      out="fade"
      o={range.out}
      className="pointer-events-none absolute top-6 right-5 z-20 hidden flex-col items-end gap-1 rounded-xl border border-[#E7C27A]/35 bg-black/45 px-4 py-2.5 text-right backdrop-blur-md lg:top-10 lg:right-12 lg:flex"
    >
      <span className="font-(family-name:--font-dm-sans) text-[10px] font-semibold tracking-[0.24em] text-[#F3DCA6] uppercase">
        {tag}
      </span>
      <span className="font-(family-name:--font-playfair) text-sm text-[#F5F2EA]">
        {title}
      </span>
    </AscentBeat>
  );
}
