// Single responsibility: Render a single Configuration Cycle process card.
import type { CycleCardItem } from "../constants/cycle-data";
import styles from "../styles/cycle-card.module.css";

interface CycleCardProps {
  card: CycleCardItem;
  isSpecial: boolean;
}

export function CycleCard({ card, isSpecial }: Readonly<CycleCardProps>) {
  const formattedSub = card.subDescription
    .split("-")
    .map((part) => part.trim())
    .join(" · ");

  return (
    <article className={`${styles.card} ${isSpecial ? styles.cardSpecial : ""}`}>
      <div className={styles.cardMeta}>
        <span className={styles.stepNum}>{card.stepNumber}</span>
        <span className={styles.phase}>{card.phase}</span>
      </div>
      <h3 className={styles.cardTitle}>{card.title}</h3>
      <p className={styles.cardDesc}>{card.description}</p>
      <div className={styles.subFooter}>
        <p className={styles.subText}>{formattedSub}</p>
      </div>
    </article>
  );
}
