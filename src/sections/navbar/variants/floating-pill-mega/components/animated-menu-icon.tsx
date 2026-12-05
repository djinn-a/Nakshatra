import styles from "../styles/nav-menu-icon.module.css";

export interface AnimatedMenuIconProps {
  isOpen: boolean;
}

export function AnimatedMenuIcon({ isOpen }: Readonly<AnimatedMenuIconProps>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`h-6 w-6 ${isOpen ? styles.menuIconOpen : ""}`}
    >
      <line x1="4" y1="12" x2="20" y2="12" className={`${styles.menuIconLine} ${styles.menuIconLineTop}`} />
      <line x1="4" y1="12" x2="20" y2="12" className={`${styles.menuIconLine} ${styles.menuIconLineMiddle}`} />
      <line x1="4" y1="12" x2="20" y2="12" className={`${styles.menuIconLine} ${styles.menuIconLineBottom}`} />
    </svg>
  );
}
