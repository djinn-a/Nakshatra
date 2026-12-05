"use client";

// Single responsibility: Frosted glass overlay card for About Glass Hero.
import styles from "../styles/about-hero-card.module.css";
import { AboutHeroCta } from "./about-hero-cta";

interface AboutHeroCardProps {
  eyebrow: string;
  title: string;
  body: string;
  ctaLabel: string;
}

export function AboutHeroCard({
  eyebrow,
  title,
  body,
  ctaLabel,
}: Readonly<AboutHeroCardProps>) {
  const parts = title.split("made more");

  return (
    <div className={styles.card}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 className={styles.heading}>
        {parts.length > 1 ? (
          <>
            <span>{parts[0]}<br /></span>
            <span>made more{parts.slice(1).join("made more")}</span>
          </>
        ) : (
          title
        )}
      </h2>
      <p className={styles.body}>{body}</p>
      {ctaLabel ? (
        <div className={styles.ctaRow}>
          <AboutHeroCta label={ctaLabel} />
        </div>
      ) : null}
    </div>
  );
}
