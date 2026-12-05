// Single responsibility: Right 55% rounded-32px office photo card for Split Contact Hero.
import styles from "../styles/split-contact-hero.module.css";

interface ContactHeroMediaProps {
  imageSrc: string;
  imageAlt: string;
}

export function ContactHeroMedia({
  imageSrc,
  imageAlt,
}: Readonly<ContactHeroMediaProps>) {
  return (
    <div className={styles.mediaCol}>
      <div className={styles.mediaCard}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imageSrc} alt={imageAlt} className={styles.mediaImg} />
      </div>
    </div>
  );
}
