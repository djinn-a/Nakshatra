import type { MethodologyStepItem } from "../data";
import styles from "../styles/methodology-card.module.css";

function getToneClass(num: string): string {
  switch (num) {
    case "01": return styles.toneAccent;
    case "02": return styles.toneInk;
    case "03": return styles.toneSwapInkToAccent;
    case "04": return styles.toneSwapAccentToInk;
    default: return styles.toneAccent;
  }
}

export function MethodologyCard({ step }: { step: MethodologyStepItem }) {
  return (
    <article className={`${styles.card} ${getToneClass(step.num)}`}>
      <div className={styles.topRow}>
        <span className={styles.stepTitle}>{step.title}</span>
        <span className={styles.dot} aria-hidden />
      </div>
      <div className={styles.num}>{step.num}</div>
      <div className={styles.descWrap}>
        <p className={styles.desc}>{step.desc}</p>
      </div>
    </article>
  );
}
