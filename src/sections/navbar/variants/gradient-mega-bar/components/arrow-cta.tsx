"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "../styles/arrow-btn.module.css";

interface ArrowCtaProps {
  label: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export function ArrowCta({ label, href = "#cta", onClick, className = "" }: ArrowCtaProps) {
  const body = (
    <span className={styles.inner}>
      <span className={styles.textAnim}>
        <span className={styles.arrowLeft} aria-hidden>
          <ArrowRight className={styles.icon} />
        </span>
        {label}
      </span>
      <span className={styles.arrowRight} aria-hidden>
        <ArrowRight className={styles.icon} />
      </span>
    </span>
  );

  if (onClick && !href) {
    return (
      <button type="button" onClick={onClick} className={`${styles.btn} ${className}`}>
        {body}
      </button>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={`${styles.btn} ${className}`}>
      {body}
    </Link>
  );
}
