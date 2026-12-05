// Single responsibility: Gradient Process Cards section shell (01-03 steps).
import type { SectionRendererProps } from "@/types";
import type { PhilosophyConfig } from "../../schema";
import { ProcessCard } from "./components/process-card";
import { PROCESS_STEPS, resolveProcessHeading } from "./constants/process-data";
import { resolveProcessThemeVars } from "./constants/process-theme";
import styles from "./styles/process-layout.module.css";

export function GradientProcessCardsPhilosophy({
  config,
  theme,
  surface,
}: Readonly<SectionRendererProps<PhilosophyConfig>>) {
  const heading = resolveProcessHeading(config);
  const themeVars = resolveProcessThemeVars(theme, surface);

  return (
    <section
      id="process-cards"
      aria-label={heading}
      style={themeVars}
      className={styles.section}
    >
      <div className={styles.container}>
        <h2 className={styles.heading}>{heading}</h2>
        <div className={styles.grid}>
          {PROCESS_STEPS.map((step) => (
            <ProcessCard key={step.number} step={step} />
          ))}
        </div>
      </div>
    </section>
  );
}
