// Single responsibility: 2x2 textured stats card for GranuleProductHero.
import type { GranuleHeroStat } from "../constants/granule-hero.data";
import styles from "../styles/granule-hero-content.module.css";

interface Props {
  readonly stats: readonly GranuleHeroStat[];
  readonly bgSrc: string;
}

export function GranuleHeroStatsCard({ stats, bgSrc }: Readonly<Props>) {
  if (!stats.length) return null;

  return (
    <div className={styles.statsCard}>
      <div className={styles.statsBgWrap} aria-hidden="true">
        <img src={bgSrc} alt="" loading="lazy" className={styles.statsBgImg} />
      </div>
      <div className={styles.statsGrid}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.statCell}>
            <span className={styles.statValue}>{stat.value}</span>
            <span className={styles.statLabel}>{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
