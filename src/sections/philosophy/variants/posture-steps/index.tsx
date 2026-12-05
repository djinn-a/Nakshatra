// Single responsibility: Posture Steps (Section 3) philosophy variant entry.
import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import type { PhilosophyConfig } from "../../schema";
import { PostureStepsPanel } from "./components/posture-steps-panel";
import { PostureTextCol } from "./components/posture-text-col";
import { resolvePostureData } from "./constants/posture-data";
import styles from "./styles/posture-layout.module.css";

export function PostureStepsPhilosophy({
  config,
  theme,
  resolvedTokens,
}: Readonly<SectionRendererProps<PhilosophyConfig>>) {
  const data = resolvePostureData(config);
  const cssVars = {
    "--ps-bg": resolvedTokens.bg,
    "--ps-surface": resolvedTokens.cardBg,
    "--ps-fg": resolvedTokens.fg,
    "--ps-muted": resolvedTokens.mutedFg,
    "--ps-accent": resolvedTokens.accentBg,
    "--ps-card-border": `color-mix(in srgb, ${resolvedTokens.accentBg} 16%, ${resolvedTokens.border})`,
    "--ps-pale": `color-mix(in srgb, ${resolvedTokens.accentBg} 7%, ${resolvedTokens.bg})`,
    "--ps-accent-soft": `color-mix(in srgb, ${resolvedTokens.accentBg} 12%, transparent)`,
    "--ps-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section id="posture-steps" className={styles.section} style={cssVars}>
      <div className={styles.inner}>
        <PostureTextCol data={data} />
        <PostureStepsPanel data={data} />
      </div>
    </section>
  );
}
