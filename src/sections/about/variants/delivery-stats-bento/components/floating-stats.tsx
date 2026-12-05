// Single responsibility: Overhanging floating stat pills with original Solutions SVG icons.
import type { DeliveryStat } from "../constants/delivery-data";
import styles from "../styles/delivery-stats.module.css";

export function FloatingStats({ stats }: Readonly<{ stats: DeliveryStat[] }>) {
  return (
    <div className={styles.stack}>
      {stats.map((stat) => (
        <div key={stat.label} className={styles.pill}>
          <span className={styles.iconBox}>
            <img src={stat.iconPath} alt="" className={styles.icon} />
          </span>
          <div className={styles.textWrap}>
            <span className={styles.value}>{stat.value}</span>
            <span className={styles.label}>{stat.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
