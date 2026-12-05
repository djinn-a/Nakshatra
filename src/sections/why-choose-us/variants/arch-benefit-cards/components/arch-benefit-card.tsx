// Single responsibility: Alternating circular arch-bottom / arch-top benefit card.
import type { WhyChooseUsCardItem } from "../../../schema";
import styles from "../styles/arch-cards-item.module.css";

interface Props {
  card: WhyChooseUsCardItem;
  index: number;
}

export function ArchBenefitCard({ card, index }: Readonly<Props>) {
  const isArchBottom = index % 2 === 0;

  return (
    <div className={`${styles.card} ${isArchBottom ? styles.cardBottom : styles.cardTop}`}>
      <div
        className={`${styles.circleMask} ${isArchBottom ? styles.maskBottom : styles.maskTop}`}
        aria-hidden="true"
      />
      <div className={`${styles.content} ${isArchBottom ? styles.contentBottom : styles.contentTop}`}>
        <span className={styles.number} aria-hidden="true">
          {card.number}
        </span>
        <div className={styles.copyGroup}>
          <h3 className={styles.title}>{card.title}</h3>
          <p className={styles.description}>{card.description}</p>
        </div>
      </div>
    </div>
  );
}
