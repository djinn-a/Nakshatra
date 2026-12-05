// Single responsibility: Semantic breadcrumb navigation trail for Cyber Quote Hero.
import { ChevronRight } from "lucide-react";
import type { CyberBreadcrumbItem } from "../constants/hero-data";
import styles from "../styles/hero-shell.module.css";

interface HeroBreadcrumbProps {
  items: CyberBreadcrumbItem[];
}

export function HeroBreadcrumb({ items }: Readonly<HeroBreadcrumbProps>) {
  if (!items.length) return null;

  return (
    <nav aria-label="Breadcrumb" className={styles.breadcrumbNav}>
      <ol className={styles.breadcrumbList}>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className={styles.breadcrumbItem}>
              {item.href && !isLast ? (
                <a href={item.href} className={styles.breadcrumbLink}>
                  {item.label}
                </a>
              ) : (
                <span aria-current={isLast ? "page" : undefined} className={styles.breadcrumbCurrent}>
                  {item.label}
                </span>
              )}
              {!isLast && <ChevronRight className={styles.breadcrumbSep} aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
