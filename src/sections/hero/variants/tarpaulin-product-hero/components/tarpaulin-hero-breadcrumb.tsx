// Single responsibility: Adaptive contrast breadcrumb for TarpaulinProductHero.
import styles from "../styles/tarpaulin-hero-content.module.css";
import type { TarpaulinBreadcrumbItem } from "../utils/resolve-tarpaulin-hero-config";

interface Props {
  items: readonly TarpaulinBreadcrumbItem[];
}

export function TarpaulinHeroBreadcrumb({ items }: Readonly<Props>) {
  return (
    <nav aria-label="Breadcrumb" className={styles.breadcrumbNav}>
      <ol className={styles.breadcrumbList}>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          const isCurrent = item.isCurrent ?? isLast;
          return (
            <li key={`${item.label}-${idx}`} className={isCurrent ? styles.crumbItemCurrent : styles.crumbItem}>
              {item.href && !isCurrent ? (
                <a href={item.href} className={styles.crumbLink}>
                  {item.label}
                </a>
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
