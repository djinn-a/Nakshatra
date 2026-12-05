import Link from "next/link";
import styles from "../styles/content.module.css";

interface FooterBottomBarProps {
  readonly copyrightText: string;
}

export function FooterBottomBar({ copyrightText }: FooterBottomBarProps) {
  return (
    <div className={styles.bottomBar}>
      <p className={styles.copyright}>{copyrightText}</p>
      <div className={styles.legalLinks}>
        <Link href="#privacy" className={styles.legalLink}>Privacy Policy</Link>
        <span aria-hidden="true">|</span>
        <Link href="#terms" className={styles.legalLink}>Terms &amp; Conditions</Link>
      </div>
    </div>
  );
}
