// Single responsibility: Journey Steps Grid Philosophy variant shell.
import type { SectionRendererProps } from "@/types";
import type { PhilosophyConfig } from "../../schema";
import { JourneyStepCard } from "./components/journey-step-card";
import { resolveJourneyStepsData } from "./constants/journey-data";
import { resolveJourneyThemeVars } from "./constants/journey-theme";
import styles from "./styles/journey-shell.module.css";

export function JourneyStepsGridPhilosophy({
  config,
  theme,
  resolvedTokens,
}: Readonly<SectionRendererProps<PhilosophyConfig>>) {
  const data = resolveJourneyStepsData(config);
  const themeVars = resolveJourneyThemeVars(theme, resolvedTokens);

  return (
    <section
      id="journey-steps-grid"
      aria-label={data.title}
      style={themeVars}
      className={styles.section}
    >
      <div className={styles.inner}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <p className={styles.eyebrow}>{data.eyebrow}</p>
            <h2 className={styles.title}>{data.title}</h2>
          </div>
          <div className={styles.headerRight}>
            <p className={styles.desc}>{data.description}</p>
          </div>
        </div>
        <div className={styles.grid}>
          {data.cards.map((card) => (
            <JourneyStepCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
