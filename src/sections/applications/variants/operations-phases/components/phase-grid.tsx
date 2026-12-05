// Single responsibility: Render the 4-phase operations card grid with dividers & footers.
import type { PhaseCardItem } from "../constants/phases-data";
import styles from "../styles/phases-grid.module.css";

interface PhaseGridProps {
  cards: PhaseCardItem[];
}

export function PhaseGrid({ cards }: Readonly<PhaseGridProps>) {
  return (
    <div className={styles.grid}>
      {cards.map((card) => (
        <article key={card.numberStr} className={styles.card}>
          <div className={styles.cardTop}>
            <span className={styles.numStr}>{card.numberStr}</span>
            <span className={styles.phaseLabel}>{card.phaseLabel}</span>
          </div>
          <hr className={styles.divider} />
          <div className={styles.body}>
            <h3 className={styles.cardTitle}>{card.title}</h3>
            <p className={styles.cardDesc}>{card.description}</p>
          </div>
          {card.footerText && (
            <div className={styles.footerWrap}>
              <p className={styles.footerText}>{card.footerText}</p>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
