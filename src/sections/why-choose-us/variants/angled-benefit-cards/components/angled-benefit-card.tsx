// Single responsibility: Alternating navy/blue rotated-backing benefit card with numbered top badge.
import type { AngledBenefitCardData } from "../constants/angled-cards-defaults";
import styles from "../styles/angled-card-item.module.css";

interface Props {
  card: AngledBenefitCardData;
  index: number;
}

export function AngledBenefitCard({ card, index }: Readonly<Props>) {
  const isNavy = index % 2 === 0;
  const accentBg = isNavy ? styles.accentNavy : styles.accentPrimary;
  const accentText = isNavy ? styles.titleNavy : styles.titlePrimary;

  return (
    <div className={styles.cardShell}>
      <div className={`${styles.rotatedBack} ${accentBg}`} aria-hidden="true" />
      <div className={styles.cardFront}>
        <h3 className={`${styles.cardTitle} ${accentText}`}>{card.title}</h3>
        <p className={styles.cardDesc}>{card.description}</p>
      </div>
      <div className={`${styles.badgeCircle} ${accentBg}`} aria-hidden="true">
        <span className={styles.badgeNum}>{card.number}</span>
      </div>
    </div>
  );
}
