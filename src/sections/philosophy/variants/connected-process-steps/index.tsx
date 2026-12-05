// Single responsibility: Connected Process Steps Philosophy variant shell.
import React from "react";
import type { SectionRendererProps } from "@/types";
import type { PhilosophyConfig } from "../../schema";
import { ProcessStepCard } from "./components/process-step-card";
import { resolveConnectedProcessData } from "./constants/process-data";
import { resolveProcessThemeVars } from "./constants/process-theme";
import styles from "./styles/process-shell.module.css";

export function ConnectedProcessStepsPhilosophy({
  config,
  theme,
  resolvedTokens,
}: Readonly<SectionRendererProps<PhilosophyConfig>>) {
  const data = resolveConnectedProcessData(config);
  const themeVars = resolveProcessThemeVars(theme, resolvedTokens);

  return (
    <section id="process-steps" aria-label={data.title} style={themeVars} className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>{data.eyebrow}</p>
          <div className={styles.headerRow}>
            <div className={styles.titleCol}><h2 className={styles.title}>{data.title}</h2></div>
            <div className={styles.subtitleCol}><p className={styles.subtitle}>{data.subtitle}</p></div>
          </div>
        </div>
        <div className={styles.stepsTrack}>
          {data.steps.map((step, idx) => (
            <React.Fragment key={step.id}>
              <div className={styles.stepSlot}><ProcessStepCard step={step} /></div>
              {idx < data.steps.length - 1 && (
                <div
                  className={styles.connector}
                  aria-hidden="true"
                  style={{ left: `calc(${idx * 33.33 + 16.66}% + 48px)`, width: "calc(33.33% - 96px)" }}
                >
                  <span className={styles.dot} /><span className={styles.dashedLine} /><span className={styles.dot} />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
