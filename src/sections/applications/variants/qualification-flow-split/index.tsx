// Single responsibility: Qualification Flow Split Applications variant shell.
import type { SectionRendererProps } from "@/types";
import type { ApplicationsConfig } from "../../schema";
import { QualificationFlowPanel } from "./components/qualification-flow-panel";
import { resolveQualificationData } from "./constants/qualification-data";
import { resolveQualificationThemeVars } from "./constants/qualification-theme";
import styles from "./styles/qualification-shell.module.css";

export function QualificationFlowSplitApplications({
  config,
  theme,
  resolvedTokens,
}: Readonly<SectionRendererProps<ApplicationsConfig>>) {
  const data = resolveQualificationData(config);
  const themeVars = resolveQualificationThemeVars(theme, resolvedTokens);
  const containerClass =
    data.variant === "right" ? `${styles.container} ${styles.reverse}` : styles.container;

  return (
    <section
      id="qualification-flow-split"
      aria-label={data.title}
      style={themeVars}
      className={styles.section}
    >
      <div className={containerClass}>
        <div className={styles.textCol}>
          <p className={styles.eyebrow}>{data.eyebrow}</p>
          <h2 className={styles.title}>{data.title}</h2>
          <p className={styles.desc}>{data.description}</p>
          <div className={data.highlightStyle === "white" ? styles.calloutWhite : styles.calloutBlue}>
            <p className={styles.calloutText}>
              {data.highlightPrefix && (
                <span className={styles.calloutPrefix}>{data.highlightPrefix}</span>
              )}
              {data.highlightText}
            </p>
          </div>
        </div>
        <QualificationFlowPanel
          eyebrowLeft={data.eyebrowLeft}
          eyebrowRight={data.eyebrowRight}
          isGrid={data.isGrid}
          steps={data.steps}
        />
      </div>
    </section>
  );
}
