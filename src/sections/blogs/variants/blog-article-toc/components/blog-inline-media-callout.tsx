// Single responsibility: 2-column soft-gradient inline media callout with hover-zoom thumbnail.
import { ArrowRight, Play } from "lucide-react";
import type { BlogTocMediaCalloutData } from "../constants/blog-toc-types";
import styles from "../styles/blog-media-callout.module.css";

export function BlogInlineMediaCallout({ callout }: Readonly<{ callout: BlogTocMediaCalloutData }>) {
  const isExternal = /^https?:\/\//i.test(callout.ctaHref);

  return (
    <div className={styles.card}>
      {callout.thumbnail?.url && (
        <a
          href={callout.ctaHref}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          aria-label={callout.ctaText || callout.title}
          className={styles.thumbLink}
        >
          <div className={styles.thumbWrap}>
            <img src={callout.thumbnail.url} alt={callout.thumbnail.alt} className={styles.thumbImg} />
            <div className={styles.scrim}>
              <span className={styles.playBadge}>
                <Play className={styles.playIcon} fill="currentColor" aria-hidden="true" />
              </span>
            </div>
          </div>
        </a>
      )}

      <div className={styles.copyCol}>
        <h3 className={styles.title}>{callout.title}</h3>
        <p className={styles.desc}>{callout.description}</p>
        <a
          href={callout.ctaHref}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className={styles.ctaLink}
        >
          <span>{callout.ctaText}</span>
          <ArrowRight className={styles.arrowIcon} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
