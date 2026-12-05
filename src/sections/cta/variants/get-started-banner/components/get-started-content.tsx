// Single responsibility: Left copy column (eyebrow, responsive headline/description, CTA).
import styles from "../styles/get-started-content.module.css";
import { SlingshotCta } from "./slingshot-cta";

interface GetStartedContentProps {
  eyebrowText: string;
  titleDesktop: string;
  titleMobile: string;
  descriptionDesktop: string;
  descriptionMobile: string;
  ctaText: string;
  ctaHref: string;
}

export function GetStartedContent({
  eyebrowText,
  titleDesktop,
  titleMobile,
  descriptionDesktop,
  descriptionMobile,
  ctaText,
  ctaHref,
}: Readonly<GetStartedContentProps>) {
  return (
    <div className={styles.content}>
      <div className={styles.eyebrow}>
        <span className={styles.eyebrowLine} aria-hidden="true" />
        <span className={styles.eyebrowText}>{eyebrowText}</span>
      </div>
      <div className={styles.textStack}>
        <h2 className={styles.title}>
          <span className={styles.mobileOnly}>{titleMobile}</span>
          <span className={styles.desktopOnly}>{titleDesktop}</span>
        </h2>
        <p className={styles.desc}>
          <span className={styles.mobileOnly}>{descriptionMobile}</span>
          <span className={styles.desktopOnly}>{descriptionDesktop}</span>
        </p>
      </div>
      <div className={styles.ctaWrap}>
        <SlingshotCta label={ctaText} href={ctaHref} />
      </div>
    </div>
  );
}
