// Single responsibility: Centered flanking-line eyebrow, heading, and responsive description for GranuleGridProducts.
import styles from "../styles/granule-shell.module.css";

interface Props {
  readonly headingId: string;
  readonly eyebrow: string;
  readonly heading: string;
  readonly descriptionDesktop: string;
  readonly descriptionMobile: string;
}

export function GranuleProductsHeader({
  headingId,
  eyebrow,
  heading,
  descriptionDesktop,
  descriptionMobile,
}: Readonly<Props>) {
  return (
    <header className={styles.header}>
      <div className={styles.headingGroup}>
        <div className={styles.eyebrowRow}>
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
