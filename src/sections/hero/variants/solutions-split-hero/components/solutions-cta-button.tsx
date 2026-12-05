// Single responsibility: Animated dual-arrow CTA button for Solutions Split Hero.
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "../styles/solutions-hero-btn.module.css";

type SolutionsCtaButtonProps = {
  label: string;
  href: string;
};

export function SolutionsCtaButton({ label, href }: Readonly<SolutionsCtaButtonProps>) {
  return (
    <Link href={href} className={styles.btn}>
      <span className={styles.inner}>
        <span className={styles.textAnim}>
          <span className={styles.arrowLeft} aria-hidden="true">
            <ArrowRight className={styles.icon} />
          </span>
          {label}
        </span>
        <span className={styles.arrowRight} aria-hidden="true">
          <ArrowRight className={styles.icon} />
        </span>
      </span>
    </Link>
  );
}
