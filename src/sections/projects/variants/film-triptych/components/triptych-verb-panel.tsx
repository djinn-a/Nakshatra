// Single responsibility: Unified editorial triptych card panel with parallax media, scrims, verb strip & body.

import type { CSSProperties } from "react";
import Image from "next/image";
import type { TriptychCardSpec, TriptychRange } from "../constants/triptych.types";
import trackStyles from "../styles/triptych-track.module.css";
import { TriptychBeat } from "./triptych-beat";
import { TriptychPanelBody } from "./triptych-panel-body";
import { TriptychStatsBar } from "./triptych-stats-bar";

export interface TriptychVerbPanelProps {
  readonly spec: TriptychCardSpec;
  readonly panelClass: string;
  readonly verbClass: string;
  readonly mediaClass: string;
  readonly panelInsetClass: string;
  readonly dezoom: TriptychRange;
  readonly contentIn: TriptychRange;
  readonly contentOut?: TriptychRange;
  readonly eager?: boolean;
}

export function TriptychVerbPanel(p: Readonly<TriptychVerbPanelProps>) {
  const [in0] = p.contentIn;
  const out0 = p.contentOut ? p.contentOut[0] : 105;
  const c = Boolean(p.spec.isCentered);
  const fadeMotion = p.contentOut ? "inOutFade" : "inFade";

  return (
    <div className={`${trackStyles.poster} ${p.panelClass} overflow-hidden bg-stone-950 ring-1 ring-inset`} style={{ "--tw-ring-color": "var(--ft-panel-ring)" } as CSSProperties}>
      <div className={`absolute inset-0 ${p.mediaClass}`}>
        <TriptychBeat motion="inDezoom" r={p.dezoom} className="absolute inset-0">
          <Image src={p.spec.imageSrc} alt={p.spec.imageAlt} fill loading={p.eager ? "eager" : "lazy"} decoding="async" sizes="(max-width: 1024px) 100vw, 85vw" className="object-cover object-center" />
        </TriptychBeat>
      </div>
      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${c ? "bg-radial from-black/72 via-black/48 to-black/75" : "bg-linear-to-r from-black/84 via-black/45 to-black/10"}`} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/84 via-transparent to-black/20" />
      {p.spec.id !== "stay" && (
        <TriptychBeat motion={fadeMotion} r={p.contentIn} o={p.contentOut} className={`${trackStyles.previewHide} pointer-events-none absolute hidden sm:block sm:bottom-6 sm:w-[75%] lg:bottom-5 z-30 min-w-0 ${p.spec.id === "build" ? "sm:left-[clamp(116px,9vw,164px)]" : "sm:left-10 lg:left-14"}`}>
          <TriptychStatsBar stats={p.spec.stats} compact={p.spec.id === "live"} />
        </TriptychBeat>
      )}
      <span aria-hidden="true" className={`${p.verbClass} pointer-events-none z-30`}><span className="block font-(family-name:--font-playfair) text-[clamp(14px,2.1vw,30px)] tracking-[0.18em] whitespace-nowrap text-[#F5F2EA] uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] lg:rotate-180 lg:[writing-mode:vertical-rl]">{p.spec.verb}</span></span>
      <TriptychBeat motion={fadeMotion} r={p.contentIn} o={p.contentOut} className={`${trackStyles.previewHide} absolute ${p.panelInsetClass} z-20 flex flex-col items-center justify-between px-4 pt-16 pb-12 text-center sm:px-10 sm:pt-24 sm:pb-8 lg:px-14 lg:pt-24 lg:pb-10 ${c ? "sm:items-center sm:text-center" : "sm:items-start sm:text-left"}`}>
        <TriptychPanelBody spec={p.spec} in0={in0} out0={out0} />
      </TriptychBeat>
    </div>
  );
}
