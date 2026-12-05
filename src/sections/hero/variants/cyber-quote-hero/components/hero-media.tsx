// Single responsibility: Rounded hero banner image + mobile-only glassmorphic quote card.
import styles from "../styles/hero-media.module.css";

interface HeroMediaProps {
  src: string;
  alt: string;
  quote: string;
  quoteAuthor: string;
}

export function HeroMedia({ src, alt, quote, quoteAuthor }: Readonly<HeroMediaProps>) {
  return (
    <div className={styles.mediaWrap}>
      <div className={styles.imageFrame}>
        <img src={src} alt={alt} className={styles.image} />
      </div>
      <div className={styles.quoteOverlay}>
        <p className={styles.quoteText}>{quote}</p>
        <p className={styles.quoteAuthor}>{quoteAuthor}</p>
      </div>
    </div>
  );
}
