// Single responsibility: Accessible uppercase breadcrumb trail with truncated current item.
import type { BlogBreadcrumbItem } from "../constants/blog-detail-types";
import styles from "../styles/blog-detail-typography.module.css";

interface BlogBreadcrumbProps {
  readonly items: readonly BlogBreadcrumbItem[];
}

export function BlogBreadcrumb({ items }: Readonly<BlogBreadcrumbProps>) {
  return (
    <nav aria-label="Breadcrumb" className={styles.breadcrumbNav}>
      <ol className={styles.breadcrumbList}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const isCurrent = item.isCurrent ?? isLast;
          const itemCls = isCurrent ? `${styles.breadcrumbItem} ${styles.breadcrumbCurrent}` : styles.breadcrumbItem;
          return (
            <li key={`${item.label}-${index}`} className={itemCls}>
              {item.href && !isCurrent ? (
                <a href={item.href} className={`${styles.breadcrumbText} ${styles.breadcrumbLink}`}>{item.label}</a>
              ) : (
                <span aria-current={isCurrent ? "page" : undefined} className={`${styles.breadcrumbText} ${isCurrent ? styles.breadcrumbCurrentText : styles.breadcrumbDefaultText}`}>
                  {item.label}
                </span>
              )}
              {!isLast && <span aria-hidden="true" className={styles.breadcrumbSep}>/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
