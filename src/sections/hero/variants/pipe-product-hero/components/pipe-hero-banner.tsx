// Single responsibility: Responsive art-directed hero banner image with mobile/desktop swap.
import styles from "../styles/pipe-hero.module.css";

interface Props {
  bannerImage: string;
  mobileBannerImage: string;
  bannerImageAlt: string;
}

export function PipeHeroBanner({ bannerImage, mobileBannerImage, bannerImageAlt }: Readonly<Props>) {
  return (
    <div className={styles.bannerWrap}>
      <picture className={styles.bannerPicture}>
        {mobileBannerImage ? <source media="(max-width: 767px)" srcSet={mobileBannerImage} /> : null}
        <img
          src={bannerImage}
          alt={bannerImageAlt}
          width={1440}
          height={580}
          loading="eager"
          decoding="async"
          className={styles.bannerImg}
        />
      </picture>
    </div>
  );
}
