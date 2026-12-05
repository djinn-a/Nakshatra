// Single responsibility: Theme-adaptive 4-phase Bento Expand Hero with scroll choreography & odometer results.
"use client";

import { useRef } from "react";
import type { SectionRendererProps } from "@/types";
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../schema";
import { BentoHeading } from "./components/bento-heading";
import { BentoStage } from "./components/bento-stage";
import { BENTO_HERO_DATA } from "./constants/bento-hero.data";
import { resolveBentoThemeVars } from "./constants/bento-theme";
import { useBentoScrollFallback } from "./hooks/use-bento-scroll-fallback";
import fbStyles from "./styles/bento-fallback.module.css";
import mStyles from "./styles/bento-mobile.module.css";
import trackStyles from "./styles/bento-track.module.css";

export function BentoExpandHero({ config, theme, surface, resolvedTokens }: SectionRendererProps<HeroConfig>) {
  const c = { ...HERO_DEFAULT_CONFIG, ...config };
  const sectionRef = useRef<HTMLElement | null>(null);
  useBentoScrollFallback(sectionRef);

  const isDefaultHeading = c.visionHeading === HERO_DEFAULT_CONFIG.visionHeading;
  const isDefaultBody = c.visionBody === HERO_DEFAULT_CONFIG.visionBody;
  const isDefaultImg = c.imageUrl === HERO_DEFAULT_CONFIG.imageUrl;
  const themeVars = resolveBentoThemeVars(theme, surface, resolvedTokens);

  return (
    <section
      ref={sectionRef}
      aria-label={c.srSummary || `${BENTO_HERO_DATA.titleLine1} ${BENTO_HERO_DATA.titleLine2}`}
      style={themeVars}
      className={`${trackStyles.heroTrack} ${mStyles.mHeroTrack} ${fbStyles.fbTrack} w-full pt-24 transition-colors duration-300 lg:pt-0`}
    >
      <div className={`${trackStyles.stickyViewport} ${mStyles.mStickyViewport} ${fbStyles.fbSticky}`}>
        <BentoHeading
          titleLine1={isDefaultHeading ? BENTO_HERO_DATA.titleLine1 : c.visionHeading}
          titleLine2={isDefaultHeading ? BENTO_HERO_DATA.titleLine2 : undefined}
          description={isDefaultBody ? BENTO_HERO_DATA.description : c.visionBody}
          className={`${trackStyles.headingLayer} ${mStyles.mHeadingLayer}`}
        />
        <BentoStage
          mainImage={isDefaultImg ? BENTO_HERO_DATA.mainImage : c.imageUrl}
          mainAlt={isDefaultImg ? BENTO_HERO_DATA.mainAlt : c.heroTitle}
          sectionRef={sectionRef}
        />
      </div>
    </section>
  );
}
