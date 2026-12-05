// Single responsibility: Responsive 4-metric definition list bar for Category Wave Hero.
import type { WaveStatItem } from "../constants/wave-hero.data";
import styles from "../styles/wave-stats.module.css";

const LABEL_CLASSES = [styles.label0, styles.label1, styles.label2, styles.label3] as const;

export interface WaveStatsProps {
  readonly stats: readonly WaveStatItem[];
}

export function WaveStats({ stats }: WaveStatsProps) {
  if (!stats.length) return null;

  return (
    <dl className={styles.list}>
      {stats.map((item, idx) => (
        <div key={item.label} className={styles.item}>
          <dd className={styles.value}>{item.value}</dd>
          <dt className={`${styles.label} ${LABEL_CLASSES[idx] ?? styles.label0}`}>{item.label}</dt>
        </div>
      ))}
    </dl>
  );
}
