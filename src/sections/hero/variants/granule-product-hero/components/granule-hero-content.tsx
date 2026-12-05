// Single responsibility: Left-column breadcrumb, H1, description, and CTA for GranuleProductHero.
import type { GranuleBreadcrumbItem } from "../constants/granule-hero.data";
import styles from "../styles/granule-hero-content.module.css";
import { GranuleHeroBreadcrumb } from "./granule-hero-breadcrumb";
import { GranuleHeroCta } from "./granule-hero-cta";

interface Props {
  readonly breadcrumbItems: readonly GranuleBreadcrumbItem[];
  readonly title: string;
  readonly description: string;
  readonly ctaText: string;
  readonly ctaHref: string;
}

export function GranuleHeroContent({ breadcrumbItems, title, description, ctaText, ctaHref }: Readonly<Props>) {
  return (
    <div className={styles.contentCol}>
      <GranuleHeroBreadcrumb items={breadcrumbItems} />
      <div className={styles.copyGroup}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
      </div>
      {ctaText && ctaHref && (
        <div className={styles.ctaWrap}>
          <GranuleHeroCta label={ctaText} href={ctaHref} />
        </div>
      )}
    </div>
  );
}
