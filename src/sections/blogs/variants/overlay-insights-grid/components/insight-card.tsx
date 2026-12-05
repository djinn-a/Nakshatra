import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { OverlayInsightItem } from "../data";
import styles from "../styles/insight-card.module.css";

export function InsightCard({ item }: { item: OverlayInsightItem }) {
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <img src={item.image} alt={item.title} className={styles.img} />
        <div className={styles.scrim} aria-hidden />
      </div>
      <div className={styles.tagWrap}>
        <span className={styles.tag}>{item.tag}</span>
      </div>
      <div className={styles.footer}>
        <div className={styles.meta}>
          <span>{item.type}</span>
          <span className={styles.sep}>•</span>
          <span>{item.date}</span>
        </div>
        <h3 className={styles.title}>{item.title}</h3>
        <Link href={item.readMoreUrl} className={styles.readMore}>
          Read more <ArrowRight aria-hidden className={styles.arrow} />
        </Link>
      </div>
    </article>
  );
}
