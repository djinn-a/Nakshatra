"use client";

import type { CSSProperties } from "react";
import { useId } from "react";
import type { SectionRendererProps } from "@/types";
import { INDUSTRIES_DEFAULT_CONFIG, type IndustriesConfig } from "../../schema";
import { IndustriesCarousel } from "./components/industries-carousel";
import { IndustriesHeader } from "./components/industries-header";
import styles from "./styles/industries-layout.module.css";

export function MarqueeCardsIndustries({ config, resolvedTokens }: SectionRendererProps<IndustriesConfig>) {
  const headingId = useId();
  const c = { ...INDUSTRIES_DEFAULT_CONFIG, ...config };
  const cards = Array.isArray(c.cards) && c.cards.length > 0 ? c.cards : INDUSTRIES_DEFAULT_CONFIG.cards;
  const speed = Math.min(120, Math.max(10, Number(c.speedSeconds) || 35));

  const themeVars = {
    "--ind-bg": resolvedTokens.bg,
    "--ind-fg": resolvedTokens.fg,
    "--ind-muted": resolvedTokens.mutedFg,
    "--ind-card-bg": resolvedTokens.cardBg,
    "--ind-border": resolvedTokens.border,
    "--ind-blur-bg": `color-mix(in srgb, ${resolvedTokens.bg} 96%, ${resolvedTokens.fg} 4%)`,
    "--ind-icon-bg": `color-mix(in srgb, ${resolvedTokens.fg} 6%, ${resolvedTokens.bg} 94%)`,
  } as CSSProperties;

  return (
    <section aria-labelledby={headingId} className={styles.section} style={themeVars}>
      <div className={styles.wrapper}>
        <IndustriesHeader
          headingId={headingId}
          eyebrow={c.eyebrow}
          heading={c.heading}
          description={c.description}
        />
        <IndustriesCarousel industries={cards} speedSeconds={speed} />
      </div>
    </section>
  );
}
