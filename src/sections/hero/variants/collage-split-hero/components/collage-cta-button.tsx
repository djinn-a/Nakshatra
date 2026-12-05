// Single responsibility: Animated 1.5s dual-arrow CTA button for Collage Split Hero.
import { ArrowRight } from "lucide-react";
import styles from "../styles/collage-cta.module.css";

interface CollageCtaButtonProps {
  label: string;
  href: string;
}

export function CollageCtaButton({ label, href }: Readonly<CollageCtaButtonProps>) {
  return (
    <a href={href} className={styles.button}>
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
  );
}
