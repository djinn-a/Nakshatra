// Single responsibility: Perspective Split card About variant (intentionally renders no CTA).
import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import type { AboutConfig } from "../../schema";
import { resolvePerspectiveData } from "./constants/perspective-data";
import styles from "./styles/perspective-split.module.css";

export function PerspectiveSplitAbout({
  config,
  theme,
  resolvedTokens,
}: Readonly<SectionRendererProps<AboutConfig>>) {
  const data = resolvePerspectiveData(config);
  const cssVars = {
    "--ps-bg": resolvedTokens.bg,
    "--ps-fg": resolvedTokens.fg,
    "--ps-muted": resolvedTokens.mutedFg,
    "--ps-accent": resolvedTokens.accentBg,
    "--ps-border": resolvedTokens.border,
    "--ps-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section id="perspective-split" className={styles.section} style={cssVars}>
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.inner}>
            <div className={styles.leftCol}>
              <span className={styles.eyebrow}>{data.eyebrow}</span>
              <h2 className={styles.title}>{data.title}</h2>
              <div className={styles.mobileDivider} aria-hidden="true" />
              <p className={styles.desc}>{data.description}</p>
            </div>
            <div className={styles.mediaCol}>
              <img
                src={data.image.src}
                alt={data.image.alt}
                className={styles.mediaImg}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
