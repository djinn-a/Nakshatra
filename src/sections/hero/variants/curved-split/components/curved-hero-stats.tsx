// Single responsibility: Top-bordered 3-stat metric strip for Curved Split Hero.
import type { CurvedStatItem } from "../constants/curved-hero.data";
import styles from "../styles/curved-stats.module.css";

interface CurvedHeroStatsProps {
  stats: readonly CurvedStatItem[];
}

export function CurvedHeroStats({ stats }: Readonly<CurvedHeroStatsProps>) {
  if (!stats.length) return null;

  return (
    <div className={styles.stats}>
      {stats.map((item, index) => (
        <div key={`${item.label}-${index}`} className={styles.item}>
          <span className={styles.value}>{item.value}</span>
          <span className={styles.label}>{item.label}</span>
        </div>
      ))}
    </div>
  );
}
