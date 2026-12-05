// Single responsibility: Chapter 02 · Dwelling (bottom lift + full-bleed dezoom + split frame).

import { ASCENT_DWELLING_SLIDE as s } from "../constants/ascent-slides.data";
import { ASCENT_TIMELINES as T } from "../constants/ascent-timelines";
import { AscentBeat } from "./ascent-beat";
import { AscentDimensionOverlay } from "./ascent-dimension-overlay";
import { AscentSplitChapter } from "./ascent-split-chapter";
import { AscentSplitContent } from "./ascent-split-content";
import { AscentWordmark } from "./ascent-wordmark";

export function AscentDwellingChapter() {
  return (
    <AscentSplitChapter
      className="z-30"
      enter={{ kf: "lift", r: T.dwellingRise }}
      leave={{ kf: "drop", o: T.horizonRise }}
      shrink={T.shrinkDwelling}
      media={
        <>
          <AscentBeat in="dezoom" r={T.dezoomDwelling} className="absolute inset-0">
            <img src={s.imageSrc} alt={s.imageAlt} className="h-full w-full object-cover object-center" />
          </AscentBeat>
          <AscentWordmark title={s.wordmark} subtitle={s.subtitle} r={T.logoDwelling.in} o={T.logoDwelling.out} />
          <AscentBeat in="below" r={T.dwellingCopy.in} out="fade" o={T.dwellingCopy.out} className="absolute inset-x-0 bottom-0 z-20 bg-linear-to-t from-black/55 to-transparent px-5 pt-24 pb-8 lg:px-14 lg:pb-12">
            <span className="font-mono text-[11px] tracking-widest text-[#F3DCA6]">{s.tag}</span>
            <p className="font-(family-name:--font-playfair) text-2xl text-white italic sm:text-4xl lg:text-6xl">{s.quote}</p>
          </AscentBeat>
          <AscentDimensionOverlay tag={s.overlayTag} title={s.overlayTitle} range={T.dimDwelling} />
        </>
      }
      panel={<AscentSplitContent slide={s} range={T.contentDwelling} />}
    />
  );
}
