// Single responsibility: Persistent 2-column numbered (01-04) applications grid.
import type { ApplicationItemData } from "../../../schema";
import styles from "../styles/collage-list.module.css";

interface Props {
  applications: readonly ApplicationItemData[];
}

export function ApplicationsList({ applications }: Readonly<Props>) {
  return (
    <ul className={styles.list}>
      {applications.map((item) => (
        <li key={item.id} className={styles.item}>
          <span className={styles.number} aria-hidden="true">
            {item.id}
          </span>
          <div className={styles.copy}>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.description}>{item.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
