// Single responsibility: Chapter 01 · Ground (horizontal iris reveal + split frame; serves as 100svh Compose Mode hero).

import { ASCENT_GROUND_SLIDE as s } from "../constants/ascent-slides.data";
import { ASCENT_TIMELINES as T } from "../constants/ascent-timelines";
import track from "../styles/ascent-track.module.css";
import { AscentBeat } from "./ascent-beat";
import { AscentDimensionOverlay } from "./ascent-dimension-overlay";
import { AscentSplitChapter } from "./ascent-split-chapter";
import { AscentSplitContent } from "./ascent-split-content";
import { AscentWordmark } from "./ascent-wordmark";

export function AscentGroundChapter() {
  return (
    <AscentSplitChapter
      className="z-20"
      staticHero
      leave={{ kf: "drop", o: T.dwellingRise }}
      iris={{ from: "inset(64% 0% 36% 0% round 0px)", r: T.groundReveal }}
      shrink={T.shrinkGround}
      media={
        <>
          <AscentBeat in="dezoom" r={T.dezoomGround} className="absolute inset-0">
            <img src={s.imageSrc} alt={s.imageAlt} className="h-full w-full object-cover object-center" />
          </AscentBeat>
          <div className={`${track.staticHide} pointer-events-none absolute inset-0`}>
            <AscentWordmark title={s.wordmark} subtitle={s.subtitle} r={T.logoGround.in} o={T.logoGround.out} />
            <AscentBeat in="below" r={T.groundCopy.in} out="fade" o={T.groundCopy.out} className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/55 to-transparent px-5 pt-24 pb-8 lg:px-14 lg:pb-12">
              <span className="font-mono text-[11px] tracking-widest text-[#F3DCA6]">{s.tag}</span>
              <p className="font-(family-name:--font-playfair) text-2xl text-white italic sm:text-4xl lg:text-6xl">{s.quote}</p>
            </AscentBeat>
            <AscentDimensionOverlay tag={s.overlayTag} title={s.overlayTitle} range={T.dimGround} />
          </div>
        </>
      }
      panel={<AscentSplitContent slide={s} range={T.contentGround} />}
    />
  );
}
