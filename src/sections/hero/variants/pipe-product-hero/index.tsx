"use client";
// Single responsibility: Theme-adaptive PipeProductHero variant with art-directed banner, slingshot CTA & stats badge.

import type { SectionRendererProps } from "@/types";
import type { HeroConfig } from "../../schema";
import { PipeHeroBanner } from "./components/pipe-hero-banner";
import { PipeHeroContent } from "./components/pipe-hero-content";
import { PipeHeroStatsBadge } from "./components/pipe-hero-stats-badge";
import { resolvePipeHeroThemeVars } from "./constants/pipe-hero-theme";
import styles from "./styles/pipe-hero.module.css";
import { resolvePipeHeroConfig } from "./utils/resolve-pipe-hero-config";

export function PipeProductHero({ config, theme, surface, resolvedTokens }: SectionRendererProps<HeroConfig>) {
  const data = resolvePipeHeroConfig(config);
  const vars = resolvePipeHeroThemeVars(theme, surface, resolvedTokens);

  return (
    <section aria-label={data.title} style={vars} className={styles.section}>
      <PipeHeroBanner
        bannerImage={data.bannerImage}
        mobileBannerImage={data.mobileBannerImage}
        bannerImageAlt={data.bannerImageAlt}
      />
      <div className={styles.container}>
        <div className={styles.innerRow}>
          <PipeHeroContent
            title={data.title}
            description={data.description}
            ctaText={data.ctaText}
            ctaLink={data.ctaLink}
            breadcrumbItems={data.breadcrumbItems}
          />
          <PipeHeroStatsBadge statsBadge={data.statsBadge} />
        </div>
      </div>
    </section>
  );
}
