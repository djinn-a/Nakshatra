// Single responsibility: Render the framed 3-card Configuration Cycle container.
import type { ConfigurationCycleData } from "../constants/cycle-data";
import styles from "../styles/cycle-shell.module.css";
import { CycleCard } from "./cycle-card";

interface CycleContainerProps {
  data: ConfigurationCycleData;
}

export function CycleContainer({ data }: Readonly<CycleContainerProps>) {
  return (
    <div className={styles.frame}>
      <div className={styles.topBar}>
        <span className={styles.metaText}>{data.headerLeft}</span>
        <span className={styles.statusBadge}>{data.headerRight}</span>
      </div>

      <div className={styles.cardsRow}>
        {data.cards.map((card, index) => (
          <CycleCard key={card.stepNumber} card={card} isSpecial={index === 2} />
        ))}
      </div>

      <div className={styles.bottomBar}>
        <div className={styles.footerLeft}>
          <span className={styles.footerDot} aria-hidden="true" />
          <p className={styles.footerCaption}>{data.footerText}</p>
        </div>
        <span className={styles.statusBadge}>{data.footerHighlight}</span>
      </div>
    </div>
  );
}
