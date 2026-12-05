// Single responsibility: Floating Client Served social-proof badge with crisp inline SVG portrait avatars.
import type { WaveClientBadge } from "../constants/wave-hero.data";
import styles from "../styles/wave-client-card.module.css";

const AVATAR_PALETTE = [
  { bg: "#DBEAFE", fg: "#1E40AF" },
  { bg: "#E0E7FF", fg: "#3730A3" },
  { bg: "#CCFBF1", fg: "#115E59" },
  { bg: "#E0F2FE", fg: "#075985" },
] as const;

export interface WaveClientCardProps {
  readonly badge: WaveClientBadge;
  readonly placement: "mobile" | "desktop";
}

export function WaveClientCard({ badge, placement }: WaveClientCardProps) {
  const posClass = placement === "mobile" ? styles.mobilePlacement : styles.desktopPlacement;

  return (
    <div className={`${styles.card} ${posClass}`}>
      <div className={styles.avatars} aria-hidden="true">
        {badge.initials.map((key, idx) => {
          const tone = AVATAR_PALETTE[idx % AVATAR_PALETTE.length];
          return (
            <span key={`${key}-${idx}`} className={styles.avatar} style={{ backgroundColor: tone.bg, color: tone.fg }}>
              <svg viewBox="0 0 32 32" fill="none" className={styles.avatarSvg}>
                <circle cx="16" cy="12" r="5.2" fill="currentColor" />
                <path d="M6.5 28C7.6 22.8 11.4 20 16 20C20.6 20 24.4 22.8 25.5 28" fill="currentColor" />
              </svg>
            </span>
          );
        })}
      </div>
      <div className={styles.meta}>
        <span className={styles.count}>{badge.count}</span>
        <span className={styles.label}>{badge.label}</span>
      </div>
    </div>
  );
}
