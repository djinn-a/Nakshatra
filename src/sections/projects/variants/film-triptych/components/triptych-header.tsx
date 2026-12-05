// Single responsibility: Theme-adaptive staggered lift & gold shimmer editorial header for Film Triptych.

import type { CSSProperties } from "react";
import type { TriptychRange } from "../constants/triptych.types";
import beatStyles from "../styles/triptych-beat.module.css";
import trackStyles from "../styles/triptych-track.module.css";
import { TriptychBeat } from "./triptych-beat";

export interface TriptychHeaderProps {
  readonly headingPrefix: string;
  readonly headingAccent: string;
  readonly description: string;
  readonly inRange: TriptychRange;
  readonly outRange: TriptychRange;
}

function splitRange(range: TriptychRange, parts: number, i: number, overlap = 0.55): TriptychRange {
  const [a, b] = range;
  const step = (b - a) / (parts - (parts - 1) * overlap);
  const start = a + i * step * (1 - overlap);
  return [start, start + step];
}

export function TriptychHeader({ headingPrefix, headingAccent, description, inRange, outRange }: Readonly<TriptychHeaderProps>) {
  const lines = [headingPrefix, headingAccent] as const;

  return (
    <TriptychBeat motion="outAbove" o={outRange} className={`${trackStyles.layer} pointer-events-none z-30 mx-auto flex h-fit max-w-[1440px] flex-col items-center gap-4 px-5 pt-6 text-center sm:items-start sm:gap-2.5 sm:px-8 sm:pt-14 sm:text-left lg:flex-row lg:items-center lg:justify-between lg:px-14 lg:pt-[clamp(48px,7.5svh,96px)]`}>
      <div className="flex flex-col items-center gap-3 sm:items-start lg:items-center lg:gap-3.5 lg:text-center">
        <h2 className="font-(family-name:--font-playfair) text-[22px] leading-7 font-bold transition-colors duration-300 sm:text-4xl sm:font-semibold lg:text-[clamp(36px,3.3cqi,48px)] lg:leading-[1.22]" style={{ color: "var(--ft-heading)" }}>
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-0.5 lg:pb-2">
              <TriptychBeat as="span" motion="inLift" r={splitRange(inRange, 3, i + 1)} className="block">
                {i === 1 ? <TriptychBeat as="span" motion="inShimmer" r={[inRange[0], inRange[1] + 6]} className={beatStyles.goldText}>{line}</TriptychBeat> : line}
              </TriptychBeat>
            </span>
          ))}
        </h2>
      </div>
      <div className="flex max-w-[460px] flex-col items-center gap-1 sm:items-start lg:w-[580px] lg:max-w-[580px] lg:items-center lg:text-center">
        <TriptychBeat as="p" motion="inBelowSm" r={splitRange(inRange, 3, 2)} className="text-center font-(family-name:--font-dm-sans) text-sm leading-6 font-normal transition-colors duration-300 sm:text-left sm:text-base lg:text-center lg:text-[19px] lg:leading-8" style={{ color: "var(--ft-body)", textWrap: "pretty" } as CSSProperties}>
          {description}
        </TriptychBeat>
      </div>
    </TriptychBeat>
  );
}
