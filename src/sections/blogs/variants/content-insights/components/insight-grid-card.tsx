// Single responsibility: Individual Insight card with CASE STUDY -> Read article override.
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { InsightCardItem } from "../constants/insights-types";
import styles from "../styles/insight-card.module.css";

export function InsightGridCard({
  label,
  pill,
  title,
  description,
  dateInfo,
  imageSrc,
  imageAlt,
  ctaLabel,
  ctaHref,
}: Readonly<InsightCardItem>) {
  const resolvedCta = label.trim().toLowerCase() === "case study" ? "Read article" : ctaLabel;

  return (
    <article className={styles.card}>
      <div className={styles.mediaBox}>
        <img src={imageSrc} alt={imageAlt} className={styles.img} loading="lazy" />
      </div>
      <div className={styles.body}>
        <div className={styles.top}>
          <div className={styles.metaRow}>
            <span className={styles.label}>{label}</span>
            <span className={styles.pill}>{pill}</span>
          </div>
          <h4 className={styles.title}>{title}</h4>
          <p className={styles.desc}>{description}</p>
        </div>
        <div className={styles.footer}>
          <span className={styles.date}>{dateInfo}</span>
          <Link href={ctaHref} className={styles.cta}>
            <span>{resolvedCta}</span>
            <ArrowRight className={styles.arrow} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
