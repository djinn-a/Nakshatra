// Single responsibility: Specialist Advisory Split Team variant shell.
import type { SectionRendererProps } from "@/types";
import type { TeamConfig } from "../../schema";
import { AdvisoryCta } from "./components/advisory-cta";
import { SpecialistCard } from "./components/specialist-card";
import { resolveSpecialistData } from "./constants/specialist-data";
import { resolveSpecialistThemeVars } from "./constants/specialist-theme";
import styles from "./styles/split-shell.module.css";

export function SpecialistAdvisorySplitTeam({
  config,
  theme,
  resolvedTokens,
}: Readonly<SectionRendererProps<TeamConfig>>) {
  const data = resolveSpecialistData(config);
  const themeVars = resolveSpecialistThemeVars(theme, resolvedTokens);

  return (
    <section id="specialist-advisory" aria-label={data.title} style={themeVars} className={styles.section}>
      <div className={styles.container}>
        <div className={styles.leftCol}>
          <div className={styles.titleGroup}>
            <p className={styles.eyebrow}>{data.eyebrow}</p>
            <h2 className={styles.title}>{data.title}</h2>
          </div>
          <p className={styles.subtitle}>{data.subtitle}</p>
          <AdvisoryCta label={data.ctaLabel} href={data.ctaHref} supportingText={data.supportingText} />
        </div>
        <div className={styles.rightCol}>
          <div className={styles.listHeader}>
            <p className={styles.listLeft}>{data.listLeft}</p>
            <p className={styles.listRight}>{data.listRight}</p>
          </div>
          <div className={styles.cardsStack}>
            {data.cards.map((card) => (
              <SpecialistCard key={card.id} card={card} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
