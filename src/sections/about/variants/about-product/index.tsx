"use client";
// Single responsibility: Theme-adaptive AboutProduct variant with centered header & responsive split media/copy.

import type { SectionRendererProps } from "@/types";
import type { AboutConfig } from "../../schema";
import { AboutProductEyebrow } from "./components/about-product-eyebrow";
import { AboutProductImage } from "./components/about-product-image";
import { resolveAboutProductThemeVars } from "./constants/about-product-theme";
import styles from "./styles/about-product.module.css";
import { resolveAboutProductConfig } from "./utils/resolve-about-product-config";

export function AboutProduct({ config, theme, surface, resolvedTokens }: SectionRendererProps<AboutConfig>) {
  const data = resolveAboutProductConfig(config);
  const vars = resolveAboutProductThemeVars(theme, surface, resolvedTokens);

  return (
    <section aria-label={data.title} style={vars} className={styles.section}>
      <div className={styles.container}>
        <header className={styles.header}>
          <AboutProductEyebrow text={data.eyebrow} />
          <h2 className={styles.heading}>{data.title}</h2>
        </header>
        <div className={styles.contentRow}>
          <AboutProductImage imageSrc={data.imageSrc} imageAlt={data.imageAlt} />
          <div className={styles.copyCol}>
            <p className={styles.body}>{data.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
