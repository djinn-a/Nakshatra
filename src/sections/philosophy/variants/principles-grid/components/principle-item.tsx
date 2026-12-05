// Single responsibility: Single 01-04 watermark principle item.
import type { PrincipleCard } from "../constants/principles-data";
import styles from "../styles/principles-grid.module.css";

interface PrincipleItemProps {
  principle: PrincipleCard;
  isLast: boolean;
}

export function PrincipleItem({
  principle,
  isLast,
}: Readonly<PrincipleItemProps>) {
  const itemClass = isLast ? styles.item : `${styles.item} ${styles.itemBordered}`;

  return (
    <article className={itemClass}>
      <div className={styles.watermark} aria-hidden="true">
        {principle.number}
      </div>
      <div className={styles.content}>
        <h3 className={styles.itemTitle}>{principle.title}</h3>
        <p className={styles.itemDesc}>{principle.description}</p>
      </div>
    </article>
  );
}
