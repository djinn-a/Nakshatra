// Single responsibility: Animated editorial copy body (eyebrow, wordmark lockup, description, CTA & mobile stats) inside a triptych panel.

import Link from "next/link";
import type { TriptychCardSpec } from "../constants/triptych.types";
import { TriptychBeat } from "./triptych-beat";
import { TriptychHeroLockup } from "./triptych-hero-lockup";
import { TriptychStaggerWords } from "./triptych-stagger-words";
import { TriptychStatsBar } from "./triptych-stats-bar";

export interface TriptychPanelBodyProps {
  readonly spec: TriptychCardSpec;
  readonly in0: number;
  readonly out0: number;
}

export function TriptychPanelBody({ spec, in0, out0 }: Readonly<TriptychPanelBodyProps>) {
  const c = Boolean(spec.isCentered);

  return (
    <div className={`my-auto flex max-w-[600px] flex-col items-center gap-2 text-center sm:gap-4 ${c ? "sm:items-center sm:text-center" : "sm:items-start sm:text-left"}`}>
      <div className="flex items-center justify-center gap-2.5 text-[9.5px] font-semibold tracking-[0.24em] text-[#E5B869] uppercase sm:gap-3 sm:text-xs">
        <span aria-hidden="true" className="h-px w-5 bg-[#D8A44C] sm:w-6" />
        <TriptychStaggerWords text={spec.eyebrow} in0={in0} inSpread={4.5} inDur={4} out0={out0} />
        <span aria-hidden="true" className={`h-px w-5 bg-[#D8A44C] sm:w-6 ${c ? "block" : "sm:hidden"}`} />
      </div>
      <TriptychHeroLockup spec={spec} in0={in0} />
      <p className={`mx-auto max-w-[92%] font-(family-name:--font-dm-sans) text-sm leading-6 font-normal text-white/95 sm:text-base sm:leading-7 ${c ? "sm:mx-auto sm:max-w-[540px]" : "sm:mx-0 sm:max-w-[530px]"}`}>
        <TriptychStaggerWords text={spec.description} in0={in0 + 2} inSpread={6} inDur={4.5} out0={out0} />
      </p>
      <TriptychBeat motion="inBelowSm" r={[in0 + 3, in0 + 8.5]} className="mt-3 sm:mt-1 sm:pt-1">
        <Link href={spec.ctaHref} className="group inline-flex items-center gap-2.5 rounded-full bg-linear-to-r from-[#E8BD70] to-[#D49B43] py-1.5 pr-1.5 pl-4 font-(family-name:--font-dm-sans) text-[11.5px] font-semibold text-[#181815] shadow-[0_10px_28px_rgba(0,0,0,0.4)] transition hover:brightness-105 sm:gap-3 sm:py-2.5 sm:pr-2.5 sm:pl-6 sm:text-sm">
          <span>{spec.ctaLabel}</span>
          <span aria-hidden="true" className="flex size-6.5 items-center justify-center rounded-full bg-[#141511] text-[#E8BD70] transition-transform group-hover:translate-x-0.5 sm:size-8">→</span>
        </Link>
      </TriptychBeat>
      {spec.id !== "stay" && (
        <div className="mt-3 w-full sm:hidden">
          <TriptychStatsBar stats={spec.stats} compact={spec.id === "live"} />
        </div>
      )}
    </div>
  );
}
