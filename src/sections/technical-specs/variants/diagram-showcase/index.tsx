"use client";
// Single responsibility: Theme-adaptive TechnicalDetails diagram showcase section variant.

import { useId } from "react";
import type { SectionRendererProps } from "@/types";
import { TECHNICAL_SPECS_DEFAULT_CONFIG, type TechnicalSpecsConfig } from "../../schema";
import { TechSpecsEyebrow } from "./components/tech-specs-eyebrow";
import { TechSpecsVisual } from "./components/tech-specs-visual";
import { resolveTechSpecsThemeVars } from "./constants/tech-specs-theme";
import styles from "./styles/tech-specs.module.css";

export function DiagramShowcaseTechnicalSpecs({ config, theme, surface, resolvedTokens }: SectionRendererProps<TechnicalSpecsConfig>) {
  const headingId = useId();
  const c = { ...TECHNICAL_SPECS_DEFAULT_CONFIG, ...config };
  const vars = resolveTechSpecsThemeVars(theme, surface, resolvedTokens);

  return (
    <section aria-labelledby={headingId} style={vars} className={styles.section}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.titleGroup}>
            <TechSpecsEyebrow text={c.eyebrow} />
            <h2 id={headingId} className={styles.heading}>
              {c.title}
            </h2>
          </div>
          <p className={styles.description}>{c.description}</p>
        </header>
        <TechSpecsVisual
          visualMode={c.visualMode ?? "images"}
          desktopImageSrc={c.desktopImageSrc}
          mobileImageSrc={c.mobileImageSrc}
          imageAlt={c.imageAlt}
          placeholderLabel={c.placeholderLabel}
        />
      </div>
    </section>
  );
}
