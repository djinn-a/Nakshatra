// Single responsibility: Split 60/40 responsive header for Team Carousel.
import styles from "../styles/team-carousel-layout.module.css";

interface TeamHeaderProps {
  eyebrow: string;
  heading: string;
  description: string;
}

export function TeamHeader({
  eyebrow,
  heading,
  description,
}: Readonly<TeamHeaderProps>) {
  return (
    <div className={styles.headerRow}>
      <div className={styles.headerLeft}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h2 className={styles.title}>{heading}</h2>
      </div>
      <div className={styles.headerRight}>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
}
