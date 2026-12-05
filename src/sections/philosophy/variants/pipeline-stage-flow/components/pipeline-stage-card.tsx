// Single responsibility: Single stage card with progress dots inside Pipeline Stage Flow.
import type { PipelineStageItem } from "../constants/pipeline-data";
import styles from "../styles/pipeline-card.module.css";

interface PipelineStageCardProps {
  card: PipelineStageItem;
}

export function PipelineStageCard({ card }: Readonly<PipelineStageCardProps>) {
  return (
    <article className={styles.card}>
      <span className={styles.stageLabel}>{card.numberStr}</span>
      <h3 className={styles.title}>{card.title}</h3>
      <div className={styles.footer}>
        <div className={styles.dots} aria-hidden="true">
          {card.dots.map((dot, idx) => (
            <span
              key={`${card.id}-dot-${idx}`}
              className={dot === "active" ? styles.dotActive : styles.dotMuted}
            />
          ))}
        </div>
        <span className={styles.footerText}>{card.footerText}</span>
      </div>
    </article>
  );
}
