// Single responsibility: Configuration Cycle (Section 4) philosophy variant entry.
import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import type { PhilosophyConfig } from "../../schema";
import { CycleContainer } from "./components/cycle-container";
import { resolveCycleData } from "./constants/cycle-data";
import styles from "./styles/cycle-shell.module.css";

export function ConfigurationCyclePhilosophy({
  config,
  theme,
  resolvedTokens,
}: Readonly<SectionRendererProps<PhilosophyConfig>>) {
  const data = resolveCycleData(config);
  const cssVars = {
    "--cc-bg": resolvedTokens.bg,
    "--cc-surface": resolvedTokens.cardBg,
    "--cc-fg": resolvedTokens.fg,
    "--cc-muted": resolvedTokens.mutedFg,
    "--cc-accent": resolvedTokens.accentBg,
    "--cc-border": resolvedTokens.border,
    "--cc-card-border": `color-mix(in srgb, ${resolvedTokens.accentBg} 18%, ${resolvedTokens.border})`,
    "--cc-accent-soft": `color-mix(in srgb, ${resolvedTokens.accentBg} 12%, transparent)`,
    "--cc-special-bg": `color-mix(in srgb, ${resolvedTokens.accentBg} 10%, ${resolvedTokens.cardBg})`,
    "--cc-sub-border": `color-mix(in srgb, ${resolvedTokens.fg} 24%, transparent)`,
    "--cc-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section id="configuration-cycle" className={styles.section} style={cssVars}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>{data.eyebrow}</span>
          <h2 className={styles.title}>{data.title}</h2>
          <p className={styles.desc}>{data.description}</p>
        </header>
        <CycleContainer data={data} />
      </div>
    </section>
  );
}
