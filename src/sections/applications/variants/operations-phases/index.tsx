// Single responsibility: 4-Phase Operations Grid (Section 8) applications variant entry.
import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import type { ApplicationsConfig } from "../../schema";
import { PhaseGrid } from "./components/phase-grid";
import { resolvePhasesData } from "./constants/phases-data";
import styles from "./styles/phases-header.module.css";

export function OperationsPhasesApplications({
  config,
  theme,
  resolvedTokens,
}: Readonly<SectionRendererProps<ApplicationsConfig>>) {
  const data = resolvePhasesData(config);
  const cssVars = {
    "--oph-bg": resolvedTokens.bg,
    "--oph-surface": resolvedTokens.cardBg,
    "--oph-fg": resolvedTokens.fg,
    "--oph-muted": resolvedTokens.mutedFg,
    "--oph-accent": resolvedTokens.accentBg,
    "--oph-card-border": `color-mix(in srgb, ${resolvedTokens.accentBg} 18%, ${resolvedTokens.border})`,
    "--oph-accent-hover": `color-mix(in srgb, ${resolvedTokens.accentBg} 45%, ${resolvedTokens.border})`,
    "--oph-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section id="operations-phases" className={styles.section} style={cssVars}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <div className={styles.titleCol}>
            <p className={styles.eyebrow}>{data.eyebrow}</p>
            <h2 className={styles.title}>{data.title}</h2>
          </div>
          <div className={styles.descCol}>
            <p className={styles.desc}>{data.description}</p>
          </div>
        </header>
        <PhaseGrid cards={data.cards} />
      </div>
    </section>
  );
}
