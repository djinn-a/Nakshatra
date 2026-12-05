// Single responsibility: Dual-arrow hover animated CTA button for Cyber Quote Hero.
import { ArrowRight } from "lucide-react";
import styles from "../styles/hero-cta.module.css";

interface HeroCtaButtonProps {
  label: string;
  href: string;
}

export function HeroCtaButton({ label, href }: Readonly<HeroCtaButtonProps>) {
  return (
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
  );
}
