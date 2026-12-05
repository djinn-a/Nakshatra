"use client";
// Single responsibility: Warm Linen Press Sanctuary Shift manifesto card with live urban-to-sanctuary AQI purification.

import { useRef, type ReactNode } from "react";
import { useSanctuaryChoreography } from "../hooks/use-sanctuary-choreography";
import trackStyles from "../styles/philosophy-track.module.css";
import aqiStyles from "../styles/sanctuary-aqi.module.css";
import beatsStyles from "../styles/sanctuary-beats.module.css";
import cardStyles from "../styles/sanctuary-card.module.css";

interface Props { readonly eyebrowPrimary: string; readonly eyebrowSecondary: string; readonly urbanMetric: string; readonly sanctuaryMetric: string; }

function Beat({ step, v, children }: { readonly step: number; readonly v: number; readonly children: ReactNode }) {
  return <span className={beatsStyles.phraseToken} data-visible={v >= step}>{children}</span>;
}

export function SanctuaryShiftManifesto({ eyebrowPrimary, eyebrowSecondary, urbanMetric, sanctuaryMetric }: Props) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const { ready, visibleStep: v, activeLine, purified, settled, sanctuaryLabel } = useSanctuaryChoreography(rootRef, urbanMetric, sanctuaryMetric);
  return (
    <div ref={rootRef} data-ready={ready} data-active-line={activeLine} data-purified={purified} data-settled={settled} className={`${trackStyles.headerManifestoAnim} ${cardStyles.shiftRoot} ${beatsStyles.beatsRoot} ${aqiStyles.aqiRoot} flex w-full flex-col items-start justify-start max-sm:px-3.5! max-sm:py-2.5! lg:max-w-[680px]`}>
      <span aria-hidden="true" className={cardStyles.linenCornerTl} />
      <span aria-hidden="true" className={cardStyles.linenCornerBr} />
      <div className={`${cardStyles.eyebrowRow} max-sm:mb-1! max-sm:text-[9px]!`}>
        <span aria-hidden="true" className={cardStyles.eyebrowLine} />
        <span className={cardStyles.eyebrowPart}>{eyebrowPrimary}</span>
        <span aria-hidden="true" className={cardStyles.eyebrowDot} />
        <span className={`${cardStyles.eyebrowPart} ${cardStyles.eyebrowPartSecondary}`}>{eyebrowSecondary}</span>
      </div>
      <p className={`${beatsStyles.manifestoBody} max-sm:text-[13px]! max-sm:leading-[1.45]!`}>
        <span className={beatsStyles.semanticLine} data-line="0">
          <Beat step={1} v={v}>{"Trade the city’s traffic and "}</Beat>
          <Beat step={2} v={v}><span className={aqiStyles.aqiUrbanPill}><span>{urbanMetric}</span><span aria-hidden="true" className={aqiStyles.strikeLine} /></span></Beat>
          <Beat step={3} v={v}>{" for Jim Corbett’s "}</Beat>
        </span>
        <span className={beatsStyles.semanticLine} data-line="1">
          <Beat step={4} v={v}><span className={beatsStyles.pureAirHighlight}>fresh forest air</span>{" "}</Beat>
          <Beat step={5} v={v}><span className={aqiStyles.aqiSanctuaryPill}><span aria-hidden="true" className={aqiStyles.breathingDot} /><span>{sanctuaryLabel}</span></span></Beat>
          <Beat step={6} v={v}>{", and "}</Beat>
          <Beat step={7} v={v}><span className={beatsStyles.serifAccent}>a place in nature<span aria-hidden="true" className={beatsStyles.drawnUnderline} /></span></Beat>
        </span>
        <span className={beatsStyles.semanticLine} data-line="2">
          <Beat step={8} v={v}>{"built for "}<span className={beatsStyles.serifLegacy}>your family</span>{" and "}</Beat>
          <Beat step={9} v={v}><span className={beatsStyles.wealthAccent}>lasting value<span aria-hidden="true" className={beatsStyles.drawnUnderline} /></span>{"."}</Beat>
        </span>
      </p>
    </div>
  );
}
