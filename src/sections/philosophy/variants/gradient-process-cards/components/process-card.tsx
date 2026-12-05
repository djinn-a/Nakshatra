// Single responsibility: Soft-gradient 01-03 process card with responsive corner watermark SVG.
import type { ProcessStep } from "../constants/process-data";
import styles from "../styles/process-card.module.css";

export function ProcessCard({ step }: Readonly<{ step: ProcessStep }>) {
  return (
    <article className={styles.card}>
      <div className={styles.headerRow}>
        <div className={styles.badge}>{step.number}</div>
        <h3 className={styles.title}>{step.title}</h3>
      </div>
      <p className={styles.desc}>{step.description}</p>
      <div className={styles.watermark} aria-hidden="true">
        <img src={step.iconPath} alt="" className={styles.watermarkIcon} />
      </div>
    </article>
  );
}
