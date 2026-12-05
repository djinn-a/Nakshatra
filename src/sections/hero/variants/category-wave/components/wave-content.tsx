// Single responsibility: Breadcrumb trail, hero heading, description, and slingshot CTA column.
import type { WaveBreadcrumbItem } from "../constants/wave-hero.data";
import styles from "../styles/wave-content.module.css";
import { WaveSlingshotCta } from "./wave-slingshot-cta";

export interface WaveContentProps {
  readonly breadcrumbs: readonly WaveBreadcrumbItem[];
  readonly title: string;
  readonly description: string;
  readonly ctaText: string;
  readonly ctaLink: string;
  readonly headingId: string;
}

export function WaveContent({ breadcrumbs, title, description, ctaText, ctaLink, headingId }: WaveContentProps) {
  return (
    <div className={styles.content}>
      <div className={styles.copyStack}>
        <div className={styles.titleBox}>
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <ol className={styles.crumbList}>
              {breadcrumbs.map((item, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                const isCurrent = item.isCurrent ?? isLast;
                return (
                  <li key={`${item.label}-${idx}`} className={`${styles.crumbItem} ${isCurrent ? styles.crumbCurrentItem : ""}`.trim()}>
                    {item.href && !isCurrent ? (
                      <a href={item.href} className={`${styles.crumbText} ${styles.crumbLink}`}>{item.label}</a>
                    ) : (
                      <span aria-current={isCurrent ? "page" : undefined} className={`${styles.crumbText} ${styles.crumbCurrent}`}>{item.label}</span>
                    )}
                    {!isLast && <span aria-hidden="true" className={styles.crumbSep}>/</span>}
                  </li>
                );
              })}
            </ol>
          </nav>
          <h1 id={headingId} className={styles.heading}>{title}</h1>
        </div>
        <p className={styles.description}>{description}</p>
      </div>
      <WaveSlingshotCta label={ctaText} href={ctaLink} />
    </div>
  );
}
