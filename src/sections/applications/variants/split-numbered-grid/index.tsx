"use client";
// Single responsibility: Theme-adaptive SplitNumberedGridApplications section variant.

import type { SectionRendererProps } from "@/types";
import { APPLICATIONS_DEFAULT_CONFIG, type ApplicationsConfig } from "../../schema";
import { ApplicationsEyebrow } from "./components/applications-eyebrow";
import { ApplicationsImage } from "./components/applications-image";
import { ApplicationsList } from "./components/applications-list";
import { resolveApplicationsThemeVars } from "./constants/applications-theme";
import styles from "./styles/applications.module.css";

export function SplitNumberedGridApplications({ config, theme, surface, resolvedTokens }: SectionRendererProps<ApplicationsConfig>) {
  const c = { ...APPLICATIONS_DEFAULT_CONFIG, ...config };
  const items = Array.isArray(c.applications) && c.applications.length > 0 ? c.applications : APPLICATIONS_DEFAULT_CONFIG.applications;
  const vars = resolveApplicationsThemeVars(theme, surface, resolvedTokens);

  return (
    <section aria-label={c.title} style={vars} className={styles.section}>
      <div className={styles.container}>
        <header className={styles.header}>
          <ApplicationsEyebrow text={c.eyebrow} />
          <h2 className={styles.heading}>{c.title}</h2>
          <p className={styles.description}>{c.description}</p>
        </header>
        <div className={styles.splitRow}>
          {c.imageSrc ? <ApplicationsImage imageSrc={c.imageSrc} imageAlt={c.imageAlt || c.title} /> : null}
          <ApplicationsList applications={items} />
        </div>
      </div>
    </section>
  );
}
