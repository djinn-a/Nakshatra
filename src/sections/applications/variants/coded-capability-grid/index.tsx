// Single responsibility: Coded Capability Grid Applications variant shell.
import type { SectionRendererProps } from "@/types";
import type { ApplicationsConfig } from "../../schema";
import { CapabilityCard } from "./components/capability-card";
import { resolveCodedGridData } from "./constants/grid-data";
import { resolveCodedGridThemeVars } from "./constants/grid-theme";
import styles from "./styles/grid-shell.module.css";

export function CodedCapabilityGridApplications({
  config,
  theme,
  resolvedTokens,
}: Readonly<SectionRendererProps<ApplicationsConfig>>) {
  const data = resolveCodedGridData(config);
  const themeVars = resolveCodedGridThemeVars(theme, resolvedTokens);

  return (
    <section id="capabilities-grid" aria-label={data.title} style={themeVars} className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <p className={styles.eyebrow}>{data.eyebrow}</p>
            <h2 className={styles.title}>{data.title}</h2>
          </div>
          <div className={styles.headerRight}>
            <p className={styles.subtitle}>{data.subtitle}</p>
          </div>
        </div>
        <div className={styles.grid}>
          {data.cards.map((card) => (
            <div key={card.id} className={styles.cell}>
              <CapabilityCard card={card} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
