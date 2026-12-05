// Single responsibility: Left-aligned white eyebrow, heading & hero-white CTA stack for ProductGetStartedCta.
import styles from "../styles/get-started.module.css";
import { HeroWhiteSlingshotButton } from "./hero-white-slingshot-button";

interface Props {
  eyebrowText?: string;
  title: string;
  ctaText?: string;
  ctaHref: string;
}

export function GetStartedContent({ eyebrowText, title, ctaText, ctaHref }: Readonly<Props>) {
  return (
    <div className={styles.contentStack}>
      {eyebrowText ? (
        <div className={styles.eyebrow}>
          <span className={styles.eyebrowLine} aria-hidden="true" />
          <span className={styles.eyebrowText}>{eyebrowText}</span>
        </div>
      ) : null}
      <h2 className={styles.heading}>{title}</h2>
      {ctaText ? (
        <div className={styles.ctaWrap}>
          <HeroWhiteSlingshotButton href={ctaHref}>{ctaText}</HeroWhiteSlingshotButton>
        </div>
      ) : null}
    </div>
  );
}
