// Single responsibility: Fixed-Curtain Parallax Valuation Pricing variant with Light/Dark adaptation.
"use client";

import { useRef } from "react";
import type { SectionRendererProps } from "@/types";
import { PRICING_DEFAULT_CONFIG, type PricingConfig } from "../../schema";
import { CurtainBackdrop } from "./components/curtain-backdrop";
import { ValuationGlassCard } from "./components/valuation-glass-card";
import { resolveCurtainThemeVars } from "./constants/curtain-theme";
import { useParallaxFallback } from "./hooks/use-parallax-fallback";
import styles from "./styles/curtain-window.module.css";

export function CurtainValuationPricing({
  config,
  theme,
  surface,
  resolvedTokens,
}: SectionRendererProps<PricingConfig>) {
  const c = { ...PRICING_DEFAULT_CONFIG, ...config };
  const windowRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  useParallaxFallback(windowRef, trackRef);

  const vars = resolveCurtainThemeVars(theme, surface, resolvedTokens);

  return (
    <section aria-label={c.eyebrow || c.subtitle} style={vars} className={styles.section}>
      <div ref={windowRef} className={styles.parallaxWindow}>
        <CurtainBackdrop src={c.heroImageSrc} alt={c.heroImageAlt} />
        <div className={styles.stageRail}>
          <div ref={trackRef} className={styles.parallaxCardTrack}>
            <ValuationGlassCard
              eyebrow={c.eyebrow}
              subtitle={c.subtitle}
              price={c.price}
              priceNote={c.priceNote}
              ctaLabel={c.ctaLabel}
              ctaHref={c.ctaHref}
              specs={c.specs}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
