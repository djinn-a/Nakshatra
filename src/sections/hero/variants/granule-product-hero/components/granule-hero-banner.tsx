// Single responsibility: Responsive top banner image frame for GranuleProductHero.
import styles from "../styles/granule-hero-shell.module.css";

interface Props {
  readonly imageSrc: string;
  readonly imageAlt: string;
}

export function GranuleHeroBanner({ imageSrc, imageAlt }: Readonly<Props>) {
  return (
    <div className={styles.bannerFrame}>
      <img
        src={imageSrc}
        alt={imageAlt}
        loading="eager"
        decoding="async"
        className={styles.bannerImg}
      />
    </div>
  );
}
