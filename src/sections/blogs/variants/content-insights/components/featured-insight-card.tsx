// Single responsibility: Featured split insight card with responsive media order & animated CTA.
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { FeaturedInsightItem } from "../constants/insights-types";
import styles from "../styles/featured-card.module.css";

export function FeaturedInsightCard({ featured }: Readonly<{ featured: FeaturedInsightItem }>) {
  return (
    <article className={styles.card}>
      <div className={styles.mediaWrap}>
        <img src={featured.imageSrc} alt={featured.imageAlt} className={styles.img} loading="lazy" />
        <div className={styles.mobileScrim} aria-hidden="true" />
      </div>
      <div className={styles.content}>
        <div className={styles.metaRow}>
          <span className={styles.label}>{featured.articleLabel}</span>
          <span className={styles.pill}>{featured.category}</span>
        </div>
        <h3 className={styles.title}>{featured.title}</h3>
        <p className={styles.desc}>{featured.description}</p>
        <Link href={featured.ctaHref} className={styles.cta}>
          <span>{featured.ctaLabel}</span>
          <ArrowRight className={styles.arrow} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
