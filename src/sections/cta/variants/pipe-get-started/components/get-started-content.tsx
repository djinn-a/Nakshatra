// Single responsibility: Left column eyebrow, responsive titles/descriptions, and Slingshot CTA for Pipe Get Started.
import styles from "../styles/banner-content.module.css";
import { CtaSlingshotButton } from "./cta-slingshot-button";

export interface GetStartedContentProps {
  readonly eyebrowText: string;
  readonly titleDesktop: string;
  readonly titleMobile: string;
  readonly descriptionDesktop: string;
  readonly descriptionMobile: string;
  readonly ctaText: string;
  readonly ctaHref: string;
}

export function GetStartedContent({
  eyebrowText, titleDesktop, titleMobile, descriptionDesktop, descriptionMobile, ctaText, ctaHref,
}: GetStartedContentProps) {
  return (
    <div className={styles.content}>
      <div className={styles.eyebrow}>
        <span className={styles.eyebrowLine} aria-hidden="true" />
        <span className={styles.eyebrowText}>{eyebrowText}</span>
      </div>
      <div className={styles.copyGroup}>
        <h2 className={styles.heading}>
          <span className={styles.mobileOnly}>{titleMobile}</span>
          <span className={styles.desktopOnly}>{titleDesktop}</span>
        </h2>
        <p className={styles.desc}>
          <span className={styles.mobileOnly}>{descriptionMobile}</span>
          <span className={styles.desktopOnly}>{descriptionDesktop}</span>
        </p>
      </div>
      <div className={styles.ctaWrap}>
        <CtaSlingshotButton label={ctaText} href={ctaHref} />
      </div>
    </div>
  );
}
