// Single responsibility: Responsive Breadcrumb trail for Collage Split Hero.
import { ChevronRight } from "lucide-react";
import type { CollageBreadcrumbItem } from "../constants/collage-hero-data";
import styles from "../styles/collage-hero.module.css";

interface CollageBreadcrumbProps {
  items: CollageBreadcrumbItem[];
}

export function CollageBreadcrumb({ items }: Readonly<CollageBreadcrumbProps>) {
  return (
    <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
      <ol className={styles.breadcrumbList}>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className={styles.breadcrumbItem}>
              {item.href && !isLast ? (
                <a href={item.href} className={styles.crumbLink}>
                  {item.label}
                </a>
              ) : (
                <span aria-current="page" className={styles.crumbCurrent}>
                  {item.label}
                </span>
              )}
              {!isLast && <ChevronRight className={styles.crumbChevron} aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
