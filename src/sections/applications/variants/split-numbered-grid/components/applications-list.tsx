// Single responsibility: Persistent 2-column numbered applications list (01-04).
import type { ApplicationItemData } from "../../../schema";
import styles from "../styles/applications.module.css";

interface Props {
  applications: readonly ApplicationItemData[];
}

export function ApplicationsList({ applications }: Readonly<Props>) {
  return (
    <ul className={styles.grid}>
      {applications.map((item, idx) => (
        <li key={`${item.id}-${idx}`} className={styles.item}>
          <span className={styles.itemNum} aria-hidden="true">
            {item.id}
          </span>
          <div className={styles.itemBody}>
            <h3 className={styles.itemTitle}>{item.title}</h3>
            <p className={styles.itemDesc}>{item.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
