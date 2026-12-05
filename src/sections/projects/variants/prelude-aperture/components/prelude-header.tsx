// Single responsibility: Choreographed editorial header that docks above the aperture before exiting.

import type { CSSProperties } from "react";
import { PRELUDE_COPY } from "../constants/prelude-copy.data";
import { PRELUDE_TIMELINES as T } from "../constants/prelude-timelines";
import kf from "../styles/prelude-keyframes.module.css";
import track from "../styles/prelude-track.module.css";
import { PreludeBeat } from "./prelude-beat";

function split(r: readonly [number, number], p: number, i: number, ov = 0.55): [number, number] {
  const step = (r[1] - r[0]) / (p - (p - 1) * ov);
  const start = r[0] + i * step * (1 - ov);
  return [start, start + step];
}

const LEFT_VARS = { "--ox": "var(--hdr-left-ox, 0px)", "--oy": "var(--hdr-left-oy, -8px)", "--os": "var(--hdr-left-os, 0.78)", "--oo": "var(--hdr-left-oo, 1)" } as const;
const RIGHT_VARS = { "--ox": "var(--hdr-right-ox, 0px)", "--oy": "var(--hdr-right-oy, -38px)", "--os": "var(--hdr-right-os, 0.88)", "--oo": "var(--hdr-right-oo, 1)" } as const;

export interface PreludeHeaderProps {
  readonly headingPrefix: string;
  readonly headingAccent: string;
  readonly description: string;
}

export function PreludeHeader({ headingPrefix, headingAccent, description }: PreludeHeaderProps) {
  const inRange = T.header.in as [number, number];
  const lines = [headingPrefix || PRELUDE_COPY.headingLines[0], headingAccent || PRELUDE_COPY.headingLines[1]];
  return (
    <PreludeBeat out="above" o={T.header.out} className={`${track.layer} pointer-events-none z-30`}>
      <div className="mx-auto flex h-fit w-full max-w-[1440px] flex-col gap-4 sm:gap-2.5 lg:flex-row lg:items-start lg:justify-between lg:gap-3" style={{ paddingTop: "var(--nt-pad-top, 5rem)", paddingInline: "var(--nt-pad-x, 3.5rem)" }}>
        <PreludeBeat out="shift-o" o={T.header.morph} vars={LEFT_VARS} className="origin-top-left flex flex-col items-start gap-3">
          <h2 className="font-(family-name:--font-playfair) text-[28px] leading-[1.18] font-semibold text-(--pa-fg) sm:text-4xl lg:text-[44px] lg:leading-[1.15]">
            {lines.map((line, i) => (
              <span key={line} className="block overflow-hidden lg:pb-2">
                <PreludeBeat as="span" in="lift" r={split(inRange, 3, i + 1)} className="block">
                  {i === 1 ? <PreludeBeat as="span" in="shimmer" r={[inRange[0], inRange[1] + 4]} className={kf.goldText}>{line}</PreludeBeat> : line}
                </PreludeBeat>
              </span>
            ))}
          </h2>
        </PreludeBeat>
        <PreludeBeat out="shift-o" o={T.header.morph} vars={RIGHT_VARS} className="origin-top-right flex max-w-[380px] flex-col gap-2 lg:mt-[44px] lg:items-end lg:border-r-2 lg:border-(--pa-accent-line) lg:pr-3.5 lg:text-right">
          <PreludeBeat as="p" in="below-sm" r={split(inRange, 3, 2)} className="font-(family-name:--font-dm-sans) text-xs leading-5 text-(--pa-muted) sm:text-sm sm:leading-6 lg:text-[15px] lg:leading-[1.65]" style={{ textWrap: "pretty" } as CSSProperties}>
            {description}
          </PreludeBeat>
        </PreludeBeat>
      </div>
    </PreludeBeat>
  );
}
