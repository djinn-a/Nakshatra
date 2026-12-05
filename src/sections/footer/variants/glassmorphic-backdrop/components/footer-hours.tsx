import type { FooterHoursRow } from "../../../schema";
import styles from "../styles/footer-blocks.module.css";

interface FooterHoursProps {
  heading: string;
  hours: FooterHoursRow[];
}

export function FooterHours({ heading, hours }: FooterHoursProps) {
  return (
    <div className={styles.hours}>
      <h3 className={styles.colHeading}>{heading}</h3>
      <div className={styles.hoursList}>
        {hours.map((row) => (
          <div key={row.label} className={styles.hoursRow}>
            <span>{row.label}</span>
            <span>{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
