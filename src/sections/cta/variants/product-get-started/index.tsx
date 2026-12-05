"use client";
// Single responsibility: Theme-adaptive ProductGetStartedCta banner card with dual art-directed backgrounds.

import type { SectionRendererProps } from "@/types";
import type { CtaConfig } from "../../schema";
import { GetStartedContent } from "./components/get-started-content";
import { resolveGetStartedThemeVars } from "./constants/get-started-theme";
import styles from "./styles/get-started.module.css";
import { resolveProductGetStartedConfig } from "./utils/resolve-get-started-config";

export function ProductGetStartedCta({ config, theme, surface, resolvedTokens }: SectionRendererProps<CtaConfig>) {
  const c = resolveProductGetStartedConfig(config);
  const vars = resolveGetStartedThemeVars(theme, surface, resolvedTokens);

  return (
    <section aria-label={c.title} style={vars} className={styles.section}>
      <div className={styles.outer}>
        <div className={styles.bannerCard}>
          <div className={styles.bgDesktop} aria-hidden="true">
            <img src={c.bgImageDesktopSrc} alt="" loading="lazy" className={styles.bgImgDesktop} />
          </div>
          <div className={styles.bgMobile} aria-hidden="true">
            <img src={c.bgImageMobileSrc} alt="" loading="lazy" className={styles.bgImgMobile} />
          </div>
          <div className={styles.scrim} aria-hidden="true" />
          <div className={styles.innerRow}>
            <div className={styles.contentPad}>
              <GetStartedContent eyebrowText={c.eyebrowText} title={c.title} ctaText={c.ctaText} ctaHref={c.ctaHref} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
