// Single responsibility: Opening 3-line manifesto poster canvas for projects:ascent-film.

import { ASCENT_POSTER } from "../constants/ascent-slides.data";
import { ASCENT_TIMELINES as T } from "../constants/ascent-timelines";
import track from "../styles/ascent-track.module.css";
import { AscentBeat } from "./ascent-beat";

export function AscentPoster() {
  return (
    <AscentBeat out="fade" o={T.posterOut} className={`${track.poster} ${track.staticHide} z-10 overflow-hidden bg-(--af-bg)`}>
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-center gap-5 px-5 pt-16 sm:px-8 lg:justify-start lg:gap-6 lg:px-14 lg:pt-28">
        <AscentBeat in="below-sm" r={T.pill.in} out="above" o={T.pill.out} className="flex flex-col items-start gap-3">
          <span className="font-(family-name:--font-dm-sans) text-[10px] font-semibold tracking-[0.3em] text-(--af-eyebrow) uppercase sm:text-xs">
            {ASCENT_POSTER.eyebrow}
          </span>
        </AscentBeat>
        <div className="mt-[2svh] flex flex-col gap-1.5 sm:gap-2 lg:mt-[6svh]">
          {ASCENT_POSTER.lines.map((l, i) => (
            <AscentBeat key={l.level} in="below" r={T.lines[i]} out="above" o={T.linesOut} className="flex items-baseline gap-4">
              <span className="font-(family-name:--font-playfair) text-[32px] leading-[1.15] text-(--af-fg) sm:text-5xl lg:text-6xl">
                {l.text}
              </span>
            </AscentBeat>
          ))}
        </div>
      </div>
    </AscentBeat>
  );
}
