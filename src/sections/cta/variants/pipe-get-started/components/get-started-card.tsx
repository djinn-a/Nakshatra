// Single responsibility: Floating Discuss Requirements glassmorphic action card for Pipe Get Started.
import { ArrowUpRight } from "lucide-react";
import type { CtaCardData } from "../../../schema";
import styles from "../styles/banner-card.module.css";

export interface GetStartedCardProps {
  readonly card: CtaCardData;
}

export function GetStartedCard({ card }: GetStartedCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.thumb}>
        <img src={card.imageSrc} alt={card.title} className={styles.thumbImg} loading="eager" />
      </div>
      <div className={styles.body}>
        <div className={styles.copy}>
          <h3 className={styles.title}>{card.title}</h3>
          <p className={styles.desc}>{card.description}</p>
        </div>
        <a href={card.linkHref} className={styles.link}>
          <span>{card.linkText}</span>
          <span className={styles.linkArrow} aria-hidden="true">
            <ArrowUpRight size={14} strokeWidth={1.75} />
          </span>
        </a>
      </div>
    </div>
  );
}
