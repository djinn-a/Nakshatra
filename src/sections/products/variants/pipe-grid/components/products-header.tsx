// Single responsibility: Centered eyebrow, heading, and mobile/desktop description header for Pipe Grid Products.
import styles from "../styles/products-header.module.css";

export interface ProductsHeaderProps {
  readonly headingId: string;
  readonly eyebrow: string;
  readonly heading: string;
  readonly descriptionDesktop: string;
  readonly descriptionMobile: string;
}

export function ProductsHeader({ headingId, eyebrow, heading, descriptionDesktop, descriptionMobile }: ProductsHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.titleStack}>
        <div className={styles.eyebrow}>
          <span className={styles.eyebrowLine} aria-hidden="true" />
          <span className={styles.eyebrowText}>{eyebrow}</span>
          <span className={styles.eyebrowLine} aria-hidden="true" />
        </div>
        <h2 id={headingId} className={styles.heading}>{heading}</h2>
      </div>
      <p className={styles.descMobile}>{descriptionMobile}</p>
      <p className={styles.descDesktop}>{descriptionDesktop}</p>
    </header>
  );
}
