// Single responsibility: Centered eyebrow, heading & responsive descriptions for Product Range.
import styles from "../styles/product-range-layout.module.css";

interface ProductsHeaderProps {
  eyebrow: string;
  heading: string;
  headingId: string;
  descriptionDesktop: string;
  descriptionMobile: string;
}

export function ProductsHeader({
  eyebrow,
  heading,
  headingId,
  descriptionDesktop,
  descriptionMobile,
}: Readonly<ProductsHeaderProps>) {
  return (
    <header className={styles.header}>
      <div className={styles.titleGroup}>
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
