// Single responsibility: 2-column Context & Approach gradient card (Philosophy variant).
import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import type { PhilosophyConfig } from "../../schema";
import { resolveApproachData } from "./constants/approach-data";
import styles from "./styles/context-approach.module.css";

export function ContextApproachPhilosophy({
  config,
  theme,
  resolvedTokens,
}: Readonly<SectionRendererProps<PhilosophyConfig>>) {
  const data = resolveApproachData(config);
  const cssVars = {
    "--ca-bg": resolvedTokens.bg,
    "--ca-fg": resolvedTokens.fg,
    "--ca-muted": resolvedTokens.mutedFg,
    "--ca-accent": resolvedTokens.accentBg,
    "--ca-border": resolvedTokens.border,
    "--ca-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section id="context-approach" className={styles.section} style={cssVars}>
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.inner}>
            <div className={styles.leftCol}>
              <span className={styles.eyebrow}>{data.eyebrow}</span>
              <h2 className={styles.title}>{data.title}</h2>
            </div>
            <div className={styles.divider} aria-hidden="true" />
            <div className={styles.rightCol}>
              <p className={styles.desc}>{data.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
