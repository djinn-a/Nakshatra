"use client";

import type { CSSProperties } from "react";
import { useId } from "react";
import type { SectionRendererProps } from "@/types";
import { WHY_CHOOSE_US_DEFAULT_CONFIG, type WhyChooseUsConfig } from "../../schema";
import { SectionEyebrow } from "./components/section-eyebrow";
import { WhyChooseUsCard } from "./components/why-choose-us-card";
import styles from "./styles/header-grid.module.css";

export function NumberedWatermarkCardsWhyChooseUs({ config, resolvedTokens }: SectionRendererProps<WhyChooseUsConfig>) {
  const headingId = useId();
  const c = { ...WHY_CHOOSE_US_DEFAULT_CONFIG, ...config };
  const cards = Array.isArray(c.cards) && c.cards.length > 0 ? c.cards : WHY_CHOOSE_US_DEFAULT_CONFIG.cards;

  const themeVars = {
    "--wcu-bg": resolvedTokens.bg,
    "--wcu-fg": resolvedTokens.fg,
    "--wcu-muted": resolvedTokens.mutedFg,
  } as CSSProperties;

  return (
    <section aria-labelledby={headingId} className={styles.section} style={themeVars}>
      <div className={styles.container}>
        <header className={styles.header}>
          <SectionEyebrow text={c.eyebrow} />
          <h2 id={headingId} className={styles.heading}>
            {c.heading}
          </h2>
          <p className={styles.description}>{c.description}</p>
        </header>
        <div className={styles.grid}>
          {cards.map((card, idx) => (
            <WhyChooseUsCard key={card.id || `${card.number}-${idx}`} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
