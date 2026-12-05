// Single responsibility: Frosted glass Industry Card with Lucide icon & animated link CTA.
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getIndustryIcon, type IndustryGridCardItem } from "../constants/industry-cards-data";
import styles from "../styles/industry-card.module.css";

export function IndustryGlassCard({
  iconName,
  title,
  description,
  ctaLabel,
  ctaHref,
}: Readonly<IndustryGridCardItem>) {
  const Icon = getIndustryIcon(iconName);
  return (
    <article className={styles.card}>
      <div className={styles.body}>
        <Icon className={styles.icon} aria-hidden="true" />
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.desc}>{description}</p>
        <Link href={ctaHref} className={styles.cta}>
          <span className={styles.ctaInner}>
            <span className={styles.textAnim}>
              <span className={styles.arrowLeft} aria-hidden="true">
                <ArrowRight className={styles.arrowSvg} />
              </span>
              {ctaLabel}
            </span>
            <span className={styles.arrowRight} aria-hidden="true">
              <ArrowRight className={styles.arrowSvg} />
            </span>
          </span>
        </Link>
      </div>
    </article>
  );
}
