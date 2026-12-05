// Single responsibility: Dual mobile/desktop flow card for LeadQualificationBlock.
import type { QualificationStep } from "../constants/qualification-data";
import styles from "../styles/qualification-cards.module.css";

interface QualificationFlowCardProps {
  step: QualificationStep;
  isGrid?: boolean;
}

export function QualificationFlowCard({ step, isGrid }: Readonly<QualificationFlowCardProps>) {
  const isAccent = step.theme === "accent";
  const gridCard = (
    <div className={`${styles.gridCard} ${isAccent ? styles.cardAccent : ""} ${!isGrid ? styles.mobileOnly : ""}`}>
      <div className={styles.gridTop}>
        {step.numberStr && <span className={styles.gridNum}>{step.numberStr}</span>}
        <h3 className={styles.gridTitle}>{step.title}</h3>
      </div>
      <p className={styles.gridDesc}>{step.description}</p>
    </div>
  );

  if (isGrid) return gridCard;

  const rowCard = !step.numberStr ? (
    <div className={styles.rowSplit}>
      <h3 className={styles.rowTitle}>{step.title}</h3>
      <p className={styles.rowDescRight}>{step.description}</p>
    </div>
  ) : (
    <div className={styles.rowNumbered}>
      <span className={styles.rowBadge}>{step.numberStr}</span>
      <div className={styles.rowCopy}>
        <h3 className={styles.rowTitle}>{step.title}</h3>
        <p className={styles.rowDesc}>{step.description}</p>
      </div>
    </div>
  );

  return (
    <>
      {gridCard}
      {rowCard}
    </>
  );
}
