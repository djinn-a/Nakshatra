// Single responsibility: Product card with media, copy, stretched click target & hover arrow.
import type { ProductItem } from "../../../schema";
import styles from "../styles/product-card.module.css";

interface ProductCardProps {
  product: ProductItem;
}

export function ProductCard({ product }: Readonly<ProductCardProps>) {
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <img src={product.imageSrc} alt={product.title} width={402} height={210} className={styles.img} />
      </div>
      <div className={styles.body}>
        <div className={styles.textGroup}>
          <h3 className={styles.title}>{product.title}</h3>
          <p className={styles.desc}>{product.description}</p>
        </div>
        <a
          href={product.learnMoreHref}
          aria-label={`Learn more about ${product.title}`}
          className={styles.link}
        >
          <span>Learn More</span>
          <svg viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.arrow} aria-hidden="true">
            <path d="M5 15H25M16.25 23.75L25 15L16.25 6.25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </article>
  );
}
