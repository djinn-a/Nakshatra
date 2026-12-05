// Single responsibility: 3-Tier Access Flowchart (Section 5) technical-specs variant entry.
import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import type { TechnicalSpecsConfig } from "../../schema";
import { FlowchartPanel } from "./components/flowchart-panel";
import { resolveFlowchartData } from "./constants/flowchart-data";
import styles from "./styles/flowchart-layout.module.css";

export function AccessFlowchartTechnicalSpecs({
  config,
  theme,
  resolvedTokens,
}: Readonly<SectionRendererProps<TechnicalSpecsConfig>>) {
  const data = resolveFlowchartData(config);
  const cssVars = {
    "--af-bg": resolvedTokens.bg,
    "--af-surface": resolvedTokens.cardBg,
    "--af-fg": resolvedTokens.fg,
    "--af-muted": resolvedTokens.mutedFg,
    "--af-accent": resolvedTokens.accentBg,
    "--af-card-border": `color-mix(in srgb, ${resolvedTokens.accentBg} 18%, ${resolvedTokens.border})`,
    "--af-pale": `color-mix(in srgb, ${resolvedTokens.accentBg} 7%, ${resolvedTokens.bg})`,
    "--af-accent-soft": `color-mix(in srgb, ${resolvedTokens.accentBg} 12%, transparent)`,
    "--af-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section id="access-flowchart" className={styles.section} style={cssVars}>
      <div className={styles.inner}>
        <div className={styles.textCol}>
          <span className={styles.eyebrow}>{data.eyebrow}</span>
          <h2 className={styles.title}>{data.title}</h2>
          <p className={styles.desc}>{data.description}</p>
        </div>
        <FlowchartPanel data={data} />
      </div>
    </section>
  );
}
