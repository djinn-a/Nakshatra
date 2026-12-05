// Single responsibility: Elevated overlapping-image polymer granule card with stretched Learn More link.
import { ArrowRight } from "lucide-react";
import type { ProductItem } from "../../../schema";
import styles from "../styles/granule-card.module.css";

interface Props {
  readonly product: ProductItem;
}

export function GranuleProductCard({ product }: Readonly<Props>) {
  return (
    <article className={styles.article}>
      <div className={styles.cardBody}>
        <div className={styles.imageFrame}>
          <img
            src={product.imageSrc}
            alt={product.title}
            loading="eager"
            decoding="async"
            className={styles.cardImage}
          />
        </div>
        <div className={styles.textWrap}>
          <div className={styles.copyBlock}>
            <h3 className={styles.title}>{product.title}</h3>
            <p className={styles.description}>{product.description}</p>
          </div>
          <a
            href={product.learnMoreHref}
            aria-label={`Learn more about ${product.title}`}
            className={styles.learnMore}
          >
            <span>Learn More</span>
            <ArrowRight className={styles.arrowIcon} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
