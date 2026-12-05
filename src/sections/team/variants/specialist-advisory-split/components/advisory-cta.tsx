// Single responsibility: Dual-arrow animated advisory CTA + checkmark reassurance row.
import { ArrowRight, Check } from "lucide-react";
import styles from "../styles/advisory-cta.module.css";

interface AdvisoryCtaProps {
  label: string;
  href: string;
  supportingText: string;
}

export function AdvisoryCta({ label, href, supportingText }: Readonly<AdvisoryCtaProps>) {
  return (
    <div className={styles.ctaWrap}>
      <a href={href} className={styles.btn}>
        <span className={styles.inner}>
          <span className={styles.textAnim}>
            <span className={styles.arrowLeft} aria-hidden="true">
              <ArrowRight size={16} />
            </span>
            {label}
          </span>
          <span className={styles.arrowRight} aria-hidden="true">
            <ArrowRight size={16} />
          </span>
        </span>
      </a>
      <div className={styles.supportRow}>
        <Check className={styles.checkIcon} size={16} aria-hidden="true" />
        <p className={styles.supportText}>{supportingText}</p>
      </div>
    </div>
  );
}
