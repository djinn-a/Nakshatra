// Single responsibility: Full-bleed BlogHero backdrop with 40% scrim & theme-adaptive convex arc cutout.
import styles from "../styles/blog-hero-shell.module.css";

interface Props {
  readonly bannerImageSrc: string;
  readonly bannerImageAlt: string;
}

const ARC_PATH =
  "M390 133H0V0C65 40.53 130 60.8 195 60.8C260 60.8 325 40.53 390 0V133Z";

export function BlogHeroBanner({ bannerImageSrc, bannerImageAlt }: Props) {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <img src={bannerImageSrc} alt={bannerImageAlt} className={styles.bannerImg} />
      <div className={styles.scrim} />
      <svg
        viewBox="0 0 390 133"
        preserveAspectRatio="none"
        className={styles.curveSvg}
      >
        <path d={ARC_PATH} fillRule="evenodd" clipRule="evenodd" fill="var(--bh-bg, #fafcff)" />
      </svg>
    </div>
  );
}
