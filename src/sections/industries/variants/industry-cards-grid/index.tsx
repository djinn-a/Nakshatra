// Single responsibility: 6-card frosted glass Industries grid variant.
import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import type { IndustriesConfig } from "../../schema";
import { IndustryGlassCard } from "./components/industry-glass-card";
import { resolveIndustryGridData } from "./constants/industry-cards-data";
import styles from "./styles/industry-grid.module.css";

export function IndustryCardsGrid({
  config,
  theme,
  resolvedTokens,
}: Readonly<SectionRendererProps<IndustriesConfig>>) {
  const data = resolveIndustryGridData(config);
  const cssVars = {
    "--ig-bg": resolvedTokens.bg,
    "--ig-fg": resolvedTokens.fg,
    "--ig-muted": resolvedTokens.mutedFg,
    "--ig-accent": resolvedTokens.accentBg,
    "--ig-border": resolvedTokens.border,
    "--ig-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section id="industries-grid" className={styles.section} style={cssVars}>
      <div className={styles.container}>
        <h2 className={styles.heading}>{data.title}</h2>
        <div className={styles.grid}>
          {data.cards.map((card) => (
            <IndustryGlassCard key={card.id} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
}
