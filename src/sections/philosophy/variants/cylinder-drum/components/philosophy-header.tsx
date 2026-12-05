"use client";
// Single responsibility: Split header combining Playfair Display title and SanctuaryShiftManifesto card.

import type { PhilosophyConfig } from "../../../schema";
import mStyles from "../styles/philosophy-mobile.module.css";
import trackStyles from "../styles/philosophy-track.module.css";
import { SanctuaryShiftManifesto } from "./sanctuary-shift-manifesto";

export function PhilosophyHeader({ config }: { readonly config: PhilosophyConfig }) {
  return (
    <div className="mx-auto flex w-full max-w-[1360px] flex-col items-start justify-between gap-4 px-4 sm:gap-5 sm:px-6 md:px-12 lg:flex-row lg:items-center lg:gap-12 lg:px-14">
      <div className={`${trackStyles.headerTitleAnim} ${mStyles.mHeaderTitleAnim ?? ""} relative flex w-full flex-col items-start justify-start gap-3 sm:gap-3.5 lg:max-w-[460px] lg:shrink-0 lg:gap-4`}>
        <h2 className="m-0 font-(family-name:--font-playfair) text-[1.5rem] leading-[1.15] font-semibold text-(--ph-fg) sm:text-[2.15rem] lg:text-[46px] lg:leading-[1.15]">
          {config.heading}
        </h2>
      </div>
      <SanctuaryShiftManifesto
        eyebrowPrimary={config.eyebrowPrimary}
        eyebrowSecondary={config.eyebrowSecondary}
        urbanMetric={config.urbanMetric}
        sanctuaryMetric={config.sanctuaryMetric}
      />
    </div>
  );
}
