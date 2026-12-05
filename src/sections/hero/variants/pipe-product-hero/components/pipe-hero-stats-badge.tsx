"use client";
// Single responsibility: Fluid aspect-ratio stats badge with thumbnail, SVG bubble, avatars & counter.

import { useId } from "react";
import type { PipeHeroStatsData } from "../constants/pipe-hero-defaults";
import styles from "../styles/pipe-hero-badge.module.css";

interface Props { statsBadge: PipeHeroStatsData; }
const AVATAR_BG = ["#004aad", "#1e3a8a", "#0369a1", "#0f766e"];

export function PipeHeroStatsBadge({ statsBadge }: Readonly<Props>) {
  const gradId = useId();
  return (
    <div className={styles.badgeRoot}>
      <div className={styles.thumbBox}>
        <img src={statsBadge.thumbnailSrc} alt={statsBadge.thumbnailAlt} width={174} height={152} className={styles.thumbImg} />
      </div>
      <div className={styles.bubbleBox} aria-hidden="true">
        <svg viewBox="0 0 288 149" fill="none" preserveAspectRatio="none" className={styles.bubbleSvg}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--ph-bubble-from)" />
              <stop offset="100%" stopColor="var(--ph-bubble-to)" />
            </linearGradient>
          </defs>
          <path d="M18 0H210C220 0 228 8 228 18V54C228 65 237 74 248 74H270C280 74 288 82 288 92V131C288 141 280 149 270 149H94C84 149 76 141 76 131V96C76 85 67 76 56 76H18C8 76 0 68 0 58V18C0 8 8 0 18 0Z" fill={`url(#${gradId})`} />
        </svg>
      </div>
      <div className={styles.avatarRow}>
        {statsBadge.avatarInitials.map((initials, idx) => (
          <div key={`${initials}-${idx}`} className={styles.avatar} style={{ background: AVATAR_BG[idx % AVATAR_BG.length] }}>
            {initials}
          </div>
        ))}
      </div>
      <div className={styles.emblemBox} aria-hidden="true">
        <svg viewBox="0 0 52 52" fill="none" className={styles.emblemSvg}>
          <circle cx="26" cy="26" r="24" fill="var(--ph-primary)" fillOpacity="0.14" stroke="var(--ph-primary)" strokeWidth="2" />
          <path d="M18 26.5 23.5 32 34.5 20" stroke="var(--ph-primary)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className={styles.statReadout}>
        <span className={styles.statCount}>{statsBadge.statCount}</span>
        <span className={styles.statLabel}>{statsBadge.statLabel}</span>
      </div>
    </div>
  );
}
