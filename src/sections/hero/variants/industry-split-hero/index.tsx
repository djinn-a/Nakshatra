// Single responsibility: Split Industry Hub Hero variant (ContentMediaSection).
import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import type { HeroConfig } from "../../schema";
import { AnimatedCtaLink } from "./components/animated-cta-link";
import { resolveIndustryHeroData } from "./constants/industry-hero-data";
import styles from "./styles/industry-hero.module.css";

export function IndustrySplitHero({
  config,
  theme,
  resolvedTokens,
}: Readonly<SectionRendererProps<HeroConfig>>) {
  const data = resolveIndustryHeroData(config);
  const cssVars = {
    "--ih-bg": resolvedTokens.bg,
    "--ih-fg": resolvedTokens.fg,
    "--ih-muted": resolvedTokens.mutedFg,
    "--ih-accent": resolvedTokens.accentBg,
    "--ih-accent-fg": resolvedTokens.accentFg,
    "--ih-border": resolvedTokens.border,
    "--ih-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section id="industry-hero" className={styles.section} style={cssVars}>
      <div className={styles.container}>
        <div className={styles.row}>
          <div className={styles.textCol}>
            <span className={styles.eyebrow}>{data.eyebrow}</span>
            <h2 className={styles.title}>{data.title}</h2>
            <p className={styles.desc}>{data.description}</p>
            <div className={styles.ctaWrap}>
              <AnimatedCtaLink label={data.ctaLabel} href={data.ctaHref} />
            </div>
          </div>
          <div className={styles.mediaCol}>
            <img
              src={data.mainImage.src}
              alt={data.mainImage.alt}
              className={styles.mediaImg}
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
