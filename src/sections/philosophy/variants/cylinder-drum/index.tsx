"use client";
// Single responsibility: Theme-adaptive 800svh Philosophy Cylinder Drum section variant.

import type { SectionRendererProps } from "@/types";
import { PHILOSOPHY_DEFAULT_CONFIG, type PhilosophyConfig } from "../../schema";
import { LeafConvergenceBridge } from "./components/leaf-convergence-bridge";
import { PhilosophyCylinderRoller } from "./components/philosophy-cylinder-roller";
import { PhilosophyHeader } from "./components/philosophy-header";
import { PhilosophyImageStack } from "./components/philosophy-image-stack";
import { PHILOSOPHY_TABS } from "./constants/philosophy-tabs.data";
import { resolvePhilosophyThemeVars } from "./constants/philosophy-theme";
import mStyles from "./styles/philosophy-mobile.module.css";
import trackStyles from "./styles/philosophy-track.module.css";

export function CylinderDrumPhilosophy({ config, theme, surface, resolvedTokens }: SectionRendererProps<PhilosophyConfig>) {
  const c = { ...PHILOSOPHY_DEFAULT_CONFIG, ...config };
  const themeVars = resolvePhilosophyThemeVars(theme, surface, resolvedTokens);

  return (
    <section
      aria-label={c.badgeLabel}
      style={themeVars}
      className={`${trackStyles.philosophyTrack} ${mStyles.mTrack} relative w-full bg-(--ph-bg) transition-colors duration-300`}
    >
      <div className={`${trackStyles.philosophyStage} ${mStyles.mStage} relative flex w-full flex-col items-center justify-center pt-20 pb-8 lg:pt-0 lg:pb-0`}>
        <div aria-hidden="true" className={trackStyles.sunbeamLayer} />

        <div className={`${trackStyles.stageInnerWrap} relative z-10 flex w-full flex-col items-center justify-center gap-3 sm:gap-5 lg:gap-5 xl:gap-7`}>
          <PhilosophyHeader config={c} />

          <div className={`${trackStyles.stageBodyAnim} mx-auto flex w-full max-w-[1360px] flex-col px-4 sm:px-6 md:px-12 lg:px-14`}>
            <div className="flex w-full flex-col items-center justify-between gap-6 sm:gap-7 lg:flex-row lg:items-center lg:gap-12">
              <PhilosophyImageStack tabs={PHILOSOPHY_TABS} />
              <PhilosophyCylinderRoller tabs={PHILOSOPHY_TABS} />
            </div>
          </div>
        </div>

        <LeafConvergenceBridge label={c.bridgeLabel} />
      </div>
    </section>
  );
}
