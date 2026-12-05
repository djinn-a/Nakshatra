// Single responsibility: Read time & published date metadata row for BlogCard.
import { Calendar, Clock } from "lucide-react";
import styles from "../styles/blog-card-actions.module.css";

interface Props {
  readonly readTime: string;
  readonly publishedDate: string;
}

export function BlogCardMeta({ readTime, publishedDate }: Props) {
  return (
    <div className={styles.metaRow}>
      <div className={styles.metaItem}>
        <Clock className={styles.metaIcon} aria-hidden="true" />
        <span className={styles.metaText}>{readTime}</span>
      </div>
      <div className={styles.metaItem}>
        <Calendar className={styles.metaIcon} aria-hidden="true" />
        <span className={styles.metaText}>{publishedDate}</span>
      </div>
    </div>
  );
}
