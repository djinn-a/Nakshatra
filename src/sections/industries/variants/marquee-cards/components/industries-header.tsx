import styles from "../styles/industries-layout.module.css";

interface IndustriesHeaderProps {
  headingId: string;
  eyebrow: string;
  heading: string;
  description: string;
}

export function IndustriesHeader({ headingId, eyebrow, heading, description }: Readonly<IndustriesHeaderProps>) {
  return (
    <header className={styles.header}>
      <div className={styles.headerTop}>
        <div className={styles.eyebrow}>
          <span className={styles.eyebrowLine} aria-hidden="true" />
          <span className={styles.eyebrowText}>{eyebrow}</span>
          <span className={styles.eyebrowLine} aria-hidden="true" />
        </div>
        <div className={styles.headingWrap}>
          <h2 id={headingId} className={styles.heading}>
            {heading}
          </h2>
        </div>
      </div>
      <div className={styles.descWrap}>
        <p className={styles.description}>{description}</p>
      </div>
    </header>
  );
}
