// Single responsibility: Token-driven GranuleProductHero variant root component.
import type { SectionRendererProps } from "@/types";
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../schema";
import { GranuleHeroBanner } from "./components/granule-hero-banner";
import { GranuleHeroContent } from "./components/granule-hero-content";
import { GranuleHeroStatsCard } from "./components/granule-hero-stats-card";
import { resolveGranuleHeroData } from "./constants/granule-hero.data";
import { resolveGranuleHeroThemeVars } from "./constants/granule-hero-theme";
import styles from "./styles/granule-hero-shell.module.css";

export function GranuleProductHero({ config, theme, surface, resolvedTokens }: SectionRendererProps<HeroConfig>) {
  const merged = { ...HERO_DEFAULT_CONFIG, ...config };
  const data = resolveGranuleHeroData(merged);
  const vars = resolveGranuleHeroThemeVars(theme, surface, resolvedTokens);

  return (
    <section aria-label={data.title} style={vars} className={styles.section}>
      <div className={styles.container}>
        <GranuleHeroBanner imageSrc={data.imageSrc} imageAlt={data.imageAlt} />
        <div className={styles.bottomRow}>
          <GranuleHeroContent
            breadcrumbItems={data.breadcrumbItems}
            title={data.title}
            description={data.description}
            ctaText={data.ctaText}
            ctaHref={data.ctaHref}
          />
          <GranuleHeroStatsCard stats={data.stats} bgSrc={data.statsBgSrc} />
        </div>
      </div>
    </section>
  );
}
