// Single responsibility: Assurance Loop 2x2 (Section 7) philosophy variant entry.
import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import type { PhilosophyConfig } from "../../schema";
import { LoopPanel } from "./components/loop-panel";
import { resolveLoopData } from "./constants/loop-data";
import styles from "./styles/loop-layout.module.css";

export function AssuranceLoopPhilosophy({
  config,
  theme,
  resolvedTokens,
}: Readonly<SectionRendererProps<PhilosophyConfig>>) {
  const data = resolveLoopData(config);
  const cssVars = {
    "--al-bg": resolvedTokens.bg,
    "--al-surface": resolvedTokens.cardBg,
    "--al-fg": resolvedTokens.fg,
    "--al-muted": resolvedTokens.mutedFg,
    "--al-accent": resolvedTokens.accentBg,
    "--al-card-border": `color-mix(in srgb, ${resolvedTokens.accentBg} 18%, ${resolvedTokens.border})`,
    "--al-pale": `color-mix(in srgb, ${resolvedTokens.accentBg} 7%, ${resolvedTokens.bg})`,
    "--al-accent-soft": `color-mix(in srgb, ${resolvedTokens.accentBg} 12%, transparent)`,
    "--al-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section id="assurance-loop" className={styles.section} style={cssVars}>
      <div className={styles.inner}>
        <div className={styles.textCol}>
          <span className={styles.eyebrow}>{data.eyebrow}</span>
          <h2 className={styles.title}>{data.title}</h2>
          <p className={styles.desc}>{data.description}</p>
        </div>
        <LoopPanel data={data} />
      </div>
    </section>
  );
}
