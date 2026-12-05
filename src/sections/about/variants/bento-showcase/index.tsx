"use client";
// Single responsibility: Theme-adaptive 12-column responsive Bento Showcase About section variant.

import { useId } from "react";
import type { SectionRendererProps } from "@/types";
import type { AboutConfig } from "../../schema";
import { AboutContent } from "./components/about-content";
import { CtaSlingshotButton } from "./components/cta-slingshot-button";
import { LeadershipPortrait } from "./components/leadership-portrait";
import { ManufacturingMedia } from "./components/manufacturing-media";
import { ManufacturingStrengthCard } from "./components/manufacturing-strength-card";
import { ProvenExpertiseCard } from "./components/proven-expertise-card";
import { resolveBentoThemeVars } from "./constants/bento-theme";
import { resolveBentoConfig } from "./utils/resolve-bento-config";

export function BentoShowcaseAbout({ config, theme, surface, resolvedTokens }: SectionRendererProps<AboutConfig>) {
  const headingId = useId();
  const data = resolveBentoConfig(config);
  const vars = resolveBentoThemeVars(theme, surface, resolvedTokens);

  return (
    <section
      aria-labelledby={headingId}
      style={vars}
      className="w-full bg-(--ab-bg) px-4 py-8 transition-colors duration-300 md:px-6 md:py-[60px]"
    >
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-2 items-stretch gap-4 md:grid-cols-12 md:gap-4 lg:gap-6">
        <AboutContent headingId={headingId} eyebrow={data.eyebrow} heading={data.heading} supportingText={data.supportingText} />
        <ManufacturingMedia src={data.bannerImage} />
        <ProvenExpertiseCard card={data.expertiseCard} />
        <ManufacturingStrengthCard card={data.strengthCard} />
        <LeadershipPortrait src={data.portraitImage} ctaText={data.ctaText} ctaLink={data.ctaLink} />
        <div className="col-span-2 row-start-6 justify-self-center md:hidden">
          <CtaSlingshotButton href={data.ctaLink}>{data.ctaText}</CtaSlingshotButton>
        </div>
      </div>
    </section>
  );
}
