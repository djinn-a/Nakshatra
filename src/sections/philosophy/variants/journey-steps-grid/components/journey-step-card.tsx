// Single responsibility: Single numbered step card inside Journey Steps Grid.
import type { JourneyStepItem } from "../constants/journey-data";
import styles from "../styles/journey-card.module.css";

interface JourneyStepCardProps {
  card: JourneyStepItem;
}

export function JourneyStepCard({ card }: Readonly<JourneyStepCardProps>) {
  return (
    <article className={styles.card}>
      <div className={styles.topRow}>
        <span className={styles.badge}>{card.numberStr}</span>
        <span className={styles.dot} aria-hidden="true" />
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>{card.title}</h3>
        <p className={styles.desc}>{card.description}</p>
      </div>
      <div className={styles.footer}>
        <p className={styles.footerText}>{card.footerText}</p>
      </div>
    </article>
  );
}
