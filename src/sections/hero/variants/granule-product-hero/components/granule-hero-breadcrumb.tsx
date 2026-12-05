// Single responsibility: Theme-adaptive uppercase breadcrumb trail for GranuleProductHero.
import type { GranuleBreadcrumbItem } from "../constants/granule-hero.data";
import styles from "../styles/granule-hero-content.module.css";

interface Props {
  readonly items: readonly GranuleBreadcrumbItem[];
}

export function GranuleHeroBreadcrumb({ items }: Readonly<Props>) {
  return (
    <nav aria-label="Breadcrumb" className={styles.breadcrumbNav}>
      <ol className={styles.breadcrumbList}>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          const isCurrent = item.isCurrent ?? isLast;
          return (
            <li key={`${item.label}-${idx}`} className={isCurrent ? styles.crumbCurrentWrap : styles.crumbItem}>
              {item.href && !isCurrent ? (
                <a href={item.href} className={styles.crumbLink}>{item.label}</a>
              ) : (
                <span aria-current={isCurrent ? "page" : undefined} className={isCurrent ? styles.crumbCurrent : styles.crumbText}>
                  {item.label}
                </span>
              )}
              {!isLast && <span aria-hidden="true" className={styles.crumbSep}>/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
