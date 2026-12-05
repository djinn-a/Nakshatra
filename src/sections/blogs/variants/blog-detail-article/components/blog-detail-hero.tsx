// Single responsibility: Full-bleed to rounded responsive hero banner with dark tint overlay.
import styles from "../styles/blog-detail-shell.module.css";

interface BlogDetailHeroProps {
  readonly imageSrc: string;
  readonly imageAlt: string;
}

export function BlogDetailHero({ imageSrc, imageAlt }: Readonly<BlogDetailHeroProps>) {
  return (
    <section aria-label={imageAlt} className={styles.heroSection}>
      <div className={styles.heroFrame}>
        <img src={imageSrc} alt={imageAlt} width={1372} height={497} className={styles.heroImg} />
        <div className={styles.heroOverlay} aria-hidden="true" />
      </div>
    </section>
  );
}
