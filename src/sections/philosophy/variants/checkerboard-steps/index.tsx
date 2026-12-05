import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import { PHILOSOPHY_DEFAULT_CONFIG, type PhilosophyConfig } from "../../schema";
import { MethodologyCard } from "./components/methodology-card";
import { CHECKERBOARD_STEPS_DATA } from "./data";
import styles from "./styles/methodology-shell.module.css";

export function CheckerboardStepsPhilosophy({ config, theme, resolvedTokens }: SectionRendererProps<PhilosophyConfig>) {
  const cfg = { ...PHILOSOPHY_DEFAULT_CONFIG, ...config };
  const isDark = theme.id === "midnight-dark";
  const cssVars = {
    "--ns-bg": resolvedTokens.bg,
    "--ns-fg": resolvedTokens.fg,
    "--ns-muted": resolvedTokens.mutedFg,
    "--ns-accent": resolvedTokens.accentBg,
    "--ns-accent-fg": resolvedTokens.accentFg,
    "--ns-ink-card": isDark ? resolvedTokens.cardBg : "#0a1122",
    "--ns-ink-card-fg": "#ffffff",
    "--ns-font-display": theme.fontDisplay,
    "--ns-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section id="methodology" className={styles.section} style={cssVars}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <p className={styles.eyebrow}>{cfg.badgeLabel || CHECKERBOARD_STEPS_DATA.eyebrow}</p>
            <h2 className={styles.title}>{CHECKERBOARD_STEPS_DATA.title}</h2>
          </div>
          <div className={styles.headerRight}>
            <p className={styles.desc}>{CHECKERBOARD_STEPS_DATA.description}</p>
          </div>
        </div>
        <div className={styles.grid}>
          {CHECKERBOARD_STEPS_DATA.steps.map((step) => (
            <MethodologyCard key={step.num} step={step} />
          ))}
        </div>
      </div>
    </section>
  );
}
