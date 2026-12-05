// Single responsibility: Theme-adaptive Curved Split Hero variant with concave SVG cutout and slingshot CTA.
import type { SectionRendererProps } from "@/types";
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../schema";
import { CurvedHeroContent } from "./components/curved-hero-content";
import { CurvedHeroGraphic } from "./components/curved-hero-graphic";
import { CurvedHeroStats } from "./components/curved-hero-stats";
import { resolveCurvedCopy } from "./constants/curved-hero.data";
import { resolveCurvedThemeVars } from "./constants/curved-theme";
import styles from "./styles/curved-shell.module.css";

export function CurvedSplitHero({ config, theme, surface }: SectionRendererProps<HeroConfig>) {
  const c = { ...HERO_DEFAULT_CONFIG, ...config };
  const copy = resolveCurvedCopy(c);
  const vars = resolveCurvedThemeVars(theme, surface);

  return (
    <section aria-label={copy.sectionLabel} style={vars} className={styles.section}>
      <CurvedHeroGraphic src={copy.imageUrl} alt={copy.imageAlt} />
      <div className={styles.inner}>
        <div className={styles.col}>
          <CurvedHeroContent heading={copy.heading} description={copy.description} ctaText={copy.ctaText} />
          <CurvedHeroStats stats={copy.stats} />
        </div>
      </div>
    </section>
  );
}
