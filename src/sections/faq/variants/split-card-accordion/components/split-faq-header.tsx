// Single responsibility: Left-column FAQ header with flanking eyebrow, heading, copy & CTA button.
import styles from "../styles/split-faq.module.css";
import { FaqSlingshotButton } from "./faq-slingshot-button";

interface Props {
  eyebrow: string;
  heading: string;
  description: string;
  ctaText?: string;
  ctaLink?: string;
}

export function SplitFaqHeader({ eyebrow, heading, description, ctaText, ctaLink }: Readonly<Props>) {
  return (
    <header className={styles.header}>
      <div className={styles.eyebrow}>
        <span className={styles.eyebrowLine} aria-hidden="true" />
        <span className={styles.eyebrowText}>{eyebrow}</span>
        <span className={styles.eyebrowLine} aria-hidden="true" />
      </div>
      <h2 className={styles.heading}>{heading}</h2>
      <p className={styles.description}>{description}</p>
      {ctaText && ctaLink ? (
        <div className={styles.ctaWrap}>
          <FaqSlingshotButton href={ctaLink}>{ctaText}</FaqSlingshotButton>
        </div>
      ) : null}
    </header>
  );
}
