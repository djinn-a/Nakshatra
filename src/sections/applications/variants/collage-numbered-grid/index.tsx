"use client";
// Single responsibility: Theme-adaptive CollageNumberedGridApplications section variant.

import type { SectionRendererProps } from "@/types";
import type { ApplicationsConfig } from "../../schema";
import { ApplicationsCollage } from "./components/applications-collage";
import { ApplicationsList } from "./components/applications-list";
import { CollageEyebrow } from "./components/collage-eyebrow";
import { resolveCollageThemeVars } from "./constants/collage-theme";
import styles from "./styles/collage-shell.module.css";
import { resolveCollageConfig } from "./utils/resolve-collage-config";

export function CollageNumberedGridApplications({ config, theme, surface, resolvedTokens }: SectionRendererProps<ApplicationsConfig>) {
  const data = resolveCollageConfig(config);
  const vars = resolveCollageThemeVars(theme, surface, resolvedTokens);

  return (
    <section aria-label={data.title} style={vars} className={styles.section}>
      <div className={styles.container}>
        <header className={styles.header}>
          <CollageEyebrow text={data.eyebrow} />
          <h2 className={styles.heading}>{data.title}</h2>
          <p className={styles.description}>{data.description}</p>
        </header>
        <div className={styles.splitRow}>
          <ApplicationsCollage images={data.collageImages} trustCard={data.trustCard} />
          <ApplicationsList applications={data.applications} />
        </div>
      </div>
    </section>
  );
}
