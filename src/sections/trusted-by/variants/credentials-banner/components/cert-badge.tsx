// Single responsibility: Crisp inline SVG certification badge for Credentials Banner.
import type { CSSProperties } from "react";
import type { CertificationBadgeItem } from "../constants/credentials-data";
import styles from "../styles/banner-badge.module.css";

interface CertBadgeProps {
  item: CertificationBadgeItem;
}

export function CertBadge({ item }: Readonly<CertBadgeProps>) {
  const vars = { "--cb-desktop-w": `${item.desktopWidth}px` } as CSSProperties;

  return (
    <div className={styles.badge} style={vars} role="img" aria-label={item.label}>
      <svg className={styles.seal} viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path
          d="M20 4L33 9.5V19.5C33 27.6 27.4 34.4 20 36.5C12.6 34.4 7 27.6 7 19.5V9.5L20 4Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M14.5 20.5L18.2 24.2L26 16.4"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className={styles.code}>{item.code}</span>
      <span className={styles.sublabel}>{item.sublabel}</span>
    </div>
  );
}
