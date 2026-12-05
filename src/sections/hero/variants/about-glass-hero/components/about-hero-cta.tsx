"use client";

// Single responsibility: Dual-arrow animated CTA button for About Glass Hero.
import { ArrowRight } from "lucide-react";
import styles from "../styles/about-hero-cta.module.css";

interface AboutHeroCtaProps {
  label: string;
}

export function AboutHeroCta({ label }: Readonly<AboutHeroCtaProps>) {
  return (
    <button type="button" className={styles.btn}>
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
    </button>
  );
}
