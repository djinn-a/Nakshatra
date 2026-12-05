import Link from "next/link";
import type { FooterHoursRow, FooterLink } from "../../../schema";
import styles from "../styles/content.module.css";

interface FooterColumnsProps {
  readonly companyHeading: string;
  readonly companyLinks: readonly FooterLink[];
  readonly hoursHeading: string;
  readonly hours: readonly FooterHoursRow[];
}

export function FooterColumns({ companyHeading, companyLinks, hoursHeading, hours }: FooterColumnsProps) {
  return (
    <div className={styles.twoColGroup}>
      <div className={styles.col}>
        <h4 className={styles.heading}>{companyHeading}</h4>
        <ul className={styles.list}>
          {companyLinks.map((link) => (
            <li key={link.label}>
              <Link href={link.href || "/"} className={styles.link}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.col}>
        <h4 className={styles.heading}>{hoursHeading}</h4>
        <ul className={styles.list}>
          {hours.map((row) => (
            <li key={row.label} className={styles.hourItem}>
              <span className={styles.hourLabel}>{row.label}</span>
              <span className={styles.hourValue}>{row.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
