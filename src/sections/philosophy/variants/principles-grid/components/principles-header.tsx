// Single responsibility: Split 50/50 responsive header for Principles Grid.
import styles from "../styles/principles-header.module.css";

interface PrinciplesHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PrinciplesHeader({
  eyebrow,
  title,
  description,
}: Readonly<PrinciplesHeaderProps>) {
  return (
    <div className={styles.headerRow}>
      <div className={styles.headerLeft}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h2 className={styles.title}>{title}</h2>
      </div>
      <div className={styles.headerRight}>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
}
