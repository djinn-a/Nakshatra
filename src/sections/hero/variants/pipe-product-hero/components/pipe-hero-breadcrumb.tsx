// Single responsibility: Uppercase slash-delimited breadcrumb navigation for PipeProductHero.
import type { PipeBreadcrumbItem } from "../constants/pipe-hero-defaults";
import styles from "../styles/pipe-hero.module.css";

interface Props {
  items: readonly PipeBreadcrumbItem[];
}

export function PipeHeroBreadcrumb({ items }: Readonly<Props>) {
  return (
    <nav aria-label="Breadcrumb" className={styles.breadcrumbNav}>
      <ol className={styles.breadcrumbList}>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          const isCurrent = item.isCurrent ?? isLast;
          return (
            <li key={`${item.label}-${idx}`} className={isCurrent ? styles.crumbCurrentWrap : styles.crumbItem}>
              {item.href && !isCurrent ? (
                <a href={item.href} className={styles.crumbLink}>
                  {item.label}
                </a>
              ) : (
                <span aria-current={isCurrent ? "page" : undefined} className={isCurrent ? styles.crumbCurrent : styles.crumbLink}>
                  {item.label}
                </span>
              )}
              {!isLast ? (
                <span aria-hidden="true" className={styles.crumbSep}>
                  /
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
