// Single responsibility: Stacked mobile cards (<768px) & fluid 3-column comparison table (md+).
import type { BlogTocTableData } from "../constants/blog-toc-types";
import styles from "../styles/blog-table.module.css";
import { MultilineText } from "./multiline-text";

export function BlogComparisonTable({ table }: Readonly<{ table: BlogTocTableData }>) {
  if (!table.rows.length) return null;

  return (
    <div className={styles.card} role="region" aria-label={table.layerHeader}>
      <div className={styles.headerRow}>
        <span className={styles.headerCell}>{table.layerHeader}</span>
        <span className={styles.headerCell}>{table.focusHeader}</span>
        <span className={styles.headerCell}>{table.benefitHeader}</span>
      </div>

      <div className={styles.body}>
        {table.rows.map((row) => (
          <div key={row.id} className={styles.row}>
            <div className={styles.cellLayer}>
              <span className={styles.dot} aria-hidden="true" />
              <span className={styles.layerText}>{row.layer}</span>
            </div>
            <div className={styles.cellBlock}>
              <span className={styles.mobileLabel}>{table.focusHeader}</span>
              <span className={styles.focusText}>
                <MultilineText text={row.focus} />
              </span>
            </div>
            <div className={styles.cellBlock}>
              <span className={styles.mobileLabel}>{table.benefitHeader}</span>
              <span className={styles.benefitText}>
                <MultilineText text={row.benefit} />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
