// Single responsibility: Interactive PipeProductCard with top-left arrow badge, diagonal-cutout media, and bottom-left copy.
import { ArrowUpRight } from "lucide-react";
import type { ProductItem } from "../../../schema";
import styles from "../styles/pipe-card.module.css";
import { PipeCardMedia } from "./pipe-card-media";

export interface PipeProductCardProps {
  readonly product: ProductItem;
}

export function PipeProductCard({ product }: PipeProductCardProps) {
  return (
    <a href={product.learnMoreHref} aria-label={`Learn more about ${product.title}`} className={styles.card}>
      <span aria-hidden="true" className={styles.badge}>
        <ArrowUpRight className={styles.badgeIcon} />
      </span>
      <PipeCardMedia src={product.imageSrc} alt={product.title} />
      <div className={styles.copy}>
        <h3 className={styles.title}>{product.title}</h3>
        <p className={styles.desc}>{product.description}</p>
      </div>
    </a>
  );
}
