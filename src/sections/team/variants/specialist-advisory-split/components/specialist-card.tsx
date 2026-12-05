// Single responsibility: Responsive horizontal specialist profile card.
import type { SpecialistCardItem } from "../constants/specialist-data";
import styles from "../styles/specialist-card.module.css";

interface SpecialistCardProps {
  card: SpecialistCardItem;
}

export function SpecialistCard({ card }: Readonly<SpecialistCardProps>) {
  return (
    <article className={styles.card}>
      <div className={styles.thumbWrap}>
        <img src={card.imageSrc} alt={card.title} className={styles.thumb} />
      </div>
      <div className={styles.content}>
        <div className={styles.top}>
          <div className={styles.metaRow}>
            <p className={styles.category}>{card.category}</p>
            <p className={styles.label}>{card.label}</p>
          </div>
          <div className={styles.copy}>
            <h4 className={styles.title}>{card.title}</h4>
            <p className={styles.desc}>{card.description}</p>
          </div>
        </div>
        <div className={styles.footer}>
          <p className={styles.metadata}>{card.metadata}</p>
        </div>
      </div>
    </article>
  );
}
