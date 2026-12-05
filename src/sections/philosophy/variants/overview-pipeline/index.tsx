// Single responsibility: Overview Pipeline (Section 2) philosophy variant entry.
import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import type { PhilosophyConfig } from "../../schema";
import { PipelinePanel } from "./components/pipeline-panel";
import { resolvePipelineData } from "./constants/pipeline-data";
import styles from "./styles/pipeline-shell.module.css";

export function OverviewPipelinePhilosophy({
  config,
  theme,
  resolvedTokens,
}: Readonly<SectionRendererProps<PhilosophyConfig>>) {
  const data = resolvePipelineData(config);
  const cssVars = {
    "--op-bg": resolvedTokens.bg,
    "--op-surface": resolvedTokens.cardBg,
    "--op-fg": resolvedTokens.fg,
    "--op-muted": resolvedTokens.mutedFg,
    "--op-accent": resolvedTokens.accentBg,
    "--op-border": resolvedTokens.border,
    "--op-card-border": `color-mix(in srgb, ${resolvedTokens.accentBg} 18%, ${resolvedTokens.border})`,
    "--op-pale": `color-mix(in srgb, ${resolvedTokens.accentBg} 7%, ${resolvedTokens.bg})`,
    "--op-accent-soft": `color-mix(in srgb, ${resolvedTokens.accentBg} 12%, transparent)`,
    "--op-accent-dot": `color-mix(in srgb, ${resolvedTokens.accentBg} 30%, transparent)`,
    "--op-grad-a": `color-mix(in srgb, ${resolvedTokens.accentBg} 14%, transparent)`,
    "--op-grad-b": `color-mix(in srgb, ${resolvedTokens.accentBg} 9%, transparent)`,
    "--op-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section id="overview-pipeline" className={styles.section} style={cssVars}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>{data.eyebrow}</span>
          <h2 className={styles.title}>{data.title}</h2>
          <p className={styles.description}>{data.description}</p>
        </header>
        <PipelinePanel data={data} />
      </div>
    </section>
  );
}
