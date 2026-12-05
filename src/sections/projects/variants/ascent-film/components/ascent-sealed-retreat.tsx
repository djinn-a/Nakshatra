// Single responsibility: Chapter 03 · Horizon (dark hospitality finale + lock emblem + horizontal iris collapse).

import { ASCENT_HORIZON as h } from "../constants/ascent-slides.data";
import { ASCENT_TIMELINES as T } from "../constants/ascent-timelines";
import track from "../styles/ascent-track.module.css";
import { AscentBeat } from "./ascent-beat";
import { AscentSealedEmblem } from "./ascent-sealed-emblem";
import { AscentWordmark } from "./ascent-wordmark";

const IRIS_OUT = { "--clip-from": "inset(64% 0% 36% 0% round 0px)", "--clip-to": "var(--full-clip)" } as const;

export function AscentSealedRetreat() {
  return (
    <AscentBeat in="lift" r={T.horizonRise} className={`${track.scene} ${track.staticHide} z-40 overflow-hidden`}>
      <AscentBeat out="clip" o={T.horizonExit} vars={IRIS_OUT} className={`${track.poster} overflow-hidden bg-[#121310]`}>
        <img src={h.bgSrc} alt={h.bgAlt} className="absolute inset-0 h-full w-full object-cover object-center" />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/75 via-black/35 to-black/45" />
        <AscentBeat out="fade" o={T.horizonRetire} className="relative z-10 flex h-full flex-col items-center justify-center gap-5 px-6 py-20 text-center lg:gap-7">
          <AscentBeat in="below-sm" r={T.lock} as="span" className="font-(family-name:--font-dm-sans) text-[10px] font-semibold tracking-[0.32em] text-[#E7C27A]/90 uppercase sm:text-xs">
            {h.eyebrow}
          </AscentBeat>
          <AscentBeat in="grow" r={T.lock}><AscentSealedEmblem /></AscentBeat>
          <AscentWordmark title={h.wordmark} subtitle={h.subtitle} r={T.lockup} centered={false} />
          <AscentBeat in="below" r={T.horizonTitle} className="flex max-w-[620px] flex-col items-center gap-2.5">
            <h3 className="font-(family-name:--font-playfair) text-[26px] leading-tight text-[#F5F2EA] sm:text-4xl">{h.title}</h3>
            <p className="font-(family-name:--font-dm-sans) text-sm leading-6 text-white/75 sm:text-base">{h.sub}</p>
            <span className="font-mono text-[11px] tracking-wider text-[#F3DCA6]/85">{h.claim}</span>
          </AscentBeat>
          <AscentBeat in="below-sm" r={T.horizonCta}>
            <a href={h.ctaHref} className="group inline-flex items-center gap-3 rounded-full border border-[#E7C27A]/60 bg-black/35 px-6 py-3 font-(family-name:--font-dm-sans) text-sm font-medium tracking-wide text-[#F5F2EA] transition hover:border-[#E7C27A] hover:bg-[#E7C27A]/15">
              {h.ctaLabel}<span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
            </a>
          </AscentBeat>
        </AscentBeat>
      </AscentBeat>
    </AscentBeat>
  );
}
