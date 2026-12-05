import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { FLOATING_FOOTER_DATA } from "../data";
import styles from "../styles/footer-media.module.css";

export function FooterMediaFeature({ copyright }: { copyright: string }) {
  const { media, legalLinks } = FLOATING_FOOTER_DATA;

  return (
    <div className={styles.band}>
      <div className={styles.featureGrid}>
        <div className={styles.mediaCol}>
          <p className={styles.eyebrow}>{media.eyebrow}</p>
          <div className={styles.thumbBox}>
            <img src={media.thumbnailSrc} alt={media.heading} className={styles.thumbImg} />
            <div className={styles.playOverlay} aria-hidden>
              <span className={styles.playBadge}>
                <Play className={styles.playIcon} fill="currentColor" />
              </span>
            </div>
          </div>
        </div>

        <div className={styles.copyCol}>
          <h3 className={styles.heading}>{media.heading}</h3>
          <p className={styles.desc}>{media.description}</p>
          <Link href={media.href} className={styles.mediaCta}>
            <span>{media.ctaText}</span>
            <span className={styles.ctaCircle} aria-hidden>
              <ArrowUpRight className={styles.ctaIcon} />
            </span>
          </Link>
        </div>
      </div>

      <div className={styles.legalBar}>
        <p className={styles.legalText}>{copyright}</p>
        <div className={styles.legalLinks}>
          {legalLinks.map((link) => (
            <Link key={link.id} href={link.href} className={styles.legalLink}>{link.label}</Link>
          ))}
        </div>
      </div>
    </div>
  );
}
