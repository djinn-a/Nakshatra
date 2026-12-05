// Single responsibility: Shaped SVG trust card overlay with 4 overlapping avatars & client count.
import { TRUST_CARD_BG_PATH } from "../constants/collage-paths";
import styles from "../styles/collage-trust-card.module.css";

interface Props {
  count: string;
  label: string;
  initials: readonly string[];
}

export function ApplicationsTrustCard({ count, label, initials }: Readonly<Props>) {
  return (
    <div className={styles.trustCard}>
      <svg viewBox="0 0 260 215" preserveAspectRatio="none" fill="none" className={styles.bgSvg} aria-hidden="true">
        <path
          d={TRUST_CARD_BG_PATH}
          fill="var(--cng-trust-fill)"
          stroke="var(--cng-trust-stroke)"
          vectorEffect="non-scaling-stroke"
          strokeWidth="1"
        />
      </svg>
      <div className={styles.inner}>
        <div className={styles.avatarRow} aria-hidden="true">
          {initials.map((tag, idx) => (
            <span key={tag} className={`${styles.avatar} ${idx > 0 ? styles.avatarOverlap : ""}`.trim()}>
              {tag}
            </span>
          ))}
        </div>
        <div className={styles.statGroup}>
          <span className={styles.count}>{count}</span>
          <span className={styles.label}>{label}</span>
        </div>
      </div>
    </div>
  );
}
