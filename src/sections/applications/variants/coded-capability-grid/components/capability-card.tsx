// Single responsibility: Full-card clickable capability card with stretched ::after CTA.
import { ArrowRight } from "lucide-react";
import type { CodedCapabilityItem } from "../constants/grid-data";
import styles from "../styles/grid-card.module.css";

interface CapabilityCardProps {
  card: CodedCapabilityItem;
}

export function CapabilityCard({ card }: Readonly<CapabilityCardProps>) {
  return (
    <article className={styles.card}>
      <div className={styles.metaRow}>
        <span className={styles.metaText}>{card.code}</span>
        <span className={styles.metaCat}>{card.category}</span>
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>{card.title}</h3>
        <p className={styles.desc}>{card.description}</p>
        <a href={card.ctaHref} className={styles.cta}>
          <span>{card.ctaLabel}</span>
          <ArrowRight className={styles.arrow} size={14} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
