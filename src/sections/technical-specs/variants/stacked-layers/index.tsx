// Single responsibility: Stacked Defense Layers (Section 6) technical-specs variant entry.
import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import type { TechnicalSpecsConfig } from "../../schema";
import { LayersPanel } from "./components/layers-panel";
import { resolveLayersData } from "./constants/layers-data";
import styles from "./styles/layers-layout.module.css";

export function StackedLayersTechnicalSpecs({
  config,
  theme,
  resolvedTokens,
}: Readonly<SectionRendererProps<TechnicalSpecsConfig>>) {
  const data = resolveLayersData(config);
  const cssVars = {
    "--sl-bg": resolvedTokens.bg,
    "--sl-surface": resolvedTokens.cardBg,
    "--sl-fg": resolvedTokens.fg,
    "--sl-muted": resolvedTokens.mutedFg,
    "--sl-accent": resolvedTokens.accentBg,
    "--sl-card-border": `color-mix(in srgb, ${resolvedTokens.accentBg} 18%, ${resolvedTokens.border})`,
    "--sl-pale": `color-mix(in srgb, ${resolvedTokens.accentBg} 7%, ${resolvedTokens.bg})`,
    "--sl-accent-soft": `color-mix(in srgb, ${resolvedTokens.accentBg} 12%, transparent)`,
    "--sl-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section id="stacked-layers" className={styles.section} style={cssVars}>
      <div className={styles.inner}>
        <div className={styles.textCol}>
          <span className={styles.eyebrow}>{data.eyebrow}</span>
          <h2 className={styles.title}>{data.title}</h2>
          <p className={styles.desc}>{data.description}</p>
        </div>
        <LayersPanel data={data} />
      </div>
    </section>
  );
}
