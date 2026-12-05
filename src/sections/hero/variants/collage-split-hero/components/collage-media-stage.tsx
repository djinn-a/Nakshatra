// Single responsibility: 600:484 single or dual overlapping media collage stage.
import styles from "../styles/collage-hero.module.css";

interface CollageMediaStageProps {
  mainImage: { src: string; alt: string };
  secondaryImage?: { src: string; alt: string };
}

export function CollageMediaStage({
  mainImage,
  secondaryImage,
}: Readonly<CollageMediaStageProps>) {
  return (
    <div className={styles.mediaCol}>
      <div className={secondaryImage ? styles.mainCollage : styles.mainSingle}>
        <img src={mainImage.src} alt={mainImage.alt} className={styles.mediaImg} loading="eager" />
      </div>
      {secondaryImage && (
        <div className={styles.secondaryCard}>
          <img
            src={secondaryImage.src}
            alt={secondaryImage.alt}
            className={styles.mediaImg}
            loading="lazy"
          />
        </div>
      )}
    </div>
  );
}
