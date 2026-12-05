// Single responsibility: Floating glassmorphism feature card for Get Started Banner.
import type { CtaFeatureCard } from "../../../schema";
import styles from "../styles/get-started-floats.module.css";

interface GetStartedCardProps {
  card: CtaFeatureCard;
}

export function GetStartedCard({ card }: Readonly<GetStartedCardProps>) {
  return (
    <div className={styles.card}>
      <div className={styles.cardMedia}>
        <img src={card.imageSrc} alt={card.title} width={144} height={96} className={styles.cardImg} />
      </div>
      <div className={styles.cardBody}>
        <div className={styles.cardTextGroup}>
          <h3 className={styles.cardTitle}>{card.title}</h3>
          <p className={styles.cardDesc}>{card.description}</p>
        </div>
        <a href={card.linkHref} className={styles.cardLink}>
          <span>{card.linkText}</span>
          <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={styles.cardArrow} aria-hidden="true">
            <path d="M3.5 10.5L10.5 3.5M10.5 3.5H5.25M10.5 3.5V8.75" />
          </svg>
        </a>
      </div>
    </div>
  );
}
