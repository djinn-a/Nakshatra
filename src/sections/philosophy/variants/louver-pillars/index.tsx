// Single responsibility: Zero-JS, theme-adaptive 420svh Philosophy 3D Louver Pillars section variant.

import type { SectionRendererProps } from "@/types";
import { PHILOSOPHY_DEFAULT_CONFIG, type PhilosophyConfig } from "../../schema";
import { LouverMobilePillars } from "./components/louver-mobile-pillars";
import { LouverNarrative } from "./components/louver-narrative";
import { LouverPillarsGrid } from "./components/louver-pillars-grid";
import { LOUVER_COPY } from "./constants/louver-pillars.data";
import { resolveLouverThemeVars } from "./constants/louver-theme";
import mStyles from "./styles/louver-mobile.module.css";
import trackStyles from "./styles/louver-track.module.css";

export function LouverPillarsPhilosophy({ config, theme, surface, resolvedTokens }: SectionRendererProps<PhilosophyConfig>) {
  const c = { ...PHILOSOPHY_DEFAULT_CONFIG, ...config };
  const heading = c.heading === PHILOSOPHY_DEFAULT_CONFIG.heading ? LOUVER_COPY.heading : c.heading;
  const description = c.description?.trim() ? c.description : LOUVER_COPY.description;
  const themeVars = resolveLouverThemeVars(theme, surface, resolvedTokens);

  return (
    <section
      aria-label={c.badgeLabel}
      style={themeVars}
      className={`${trackStyles.philosophyTrack} ${mStyles.mTrack} bg-(--lp-bg) transition-colors duration-300`}
    >
      <div className={`${trackStyles.stickyViewport} relative flex w-full items-center justify-center pt-[20px] pb-0 lg:h-svh lg:py-0`}>
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-[48px] px-0 lg:h-full lg:max-w-[1600px] lg:flex-row lg:items-stretch lg:gap-8 lg:pl-[40px] lg:pr-0 xl:gap-12 xl:pl-[60px] 2xl:max-w-[1920px] 2xl:pl-[80px]">
          <div className="w-full px-4 lg:flex lg:w-auto lg:items-center lg:px-0">
            <LouverNarrative heading={heading} description={description} />
          </div>
          <LouverMobilePillars />
          <LouverPillarsGrid />
        </div>
      </div>
    </section>
  );
}

