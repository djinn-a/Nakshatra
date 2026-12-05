// Single responsibility: Accessible breadcrumb trail for Product Hero.
import type { BreadcrumbItem } from "../constants/product-hero.data";
import styles from "../styles/floating-card.module.css";

interface ProductHeroBreadcrumbProps {
  items: readonly BreadcrumbItem[];
}

export function ProductHeroBreadcrumb({ items }: Readonly<ProductHeroBreadcrumbProps>) {
  return (
    <nav aria-label="Breadcrumb" className={styles.crumbNav}>
      <ol className={styles.crumbList}>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          const isCurrent = item.isCurrent ?? isLast;
          return (
            <li
              key={`${item.label}-${idx}`}
              className={`${styles.crumbItem} ${isCurrent ? styles.crumbCurrentItem : ""}`.trim()}
            >
              {item.href && !isCurrent ? (
                <a href={item.href} className={`${styles.crumbText} ${styles.crumbLink}`}>
                  {item.label}
                </a>
              ) : (
                <span aria-current={isCurrent ? "page" : undefined} className={`${styles.crumbText} ${isCurrent ? styles.crumbCurrent : ""}`.trim()}>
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
