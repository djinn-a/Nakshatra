"use client";
import styles from "../styles/drawer.module.css";

interface HamburgerButtonProps {
  readonly isOpen: boolean;
  readonly onToggle: () => void;
  readonly openLabel: string;
  readonly closeLabel: string;
  readonly controlsId: string;
}

export function HamburgerButton({
  isOpen,
  onToggle,
  openLabel,
  closeLabel,
  controlsId,
}: HamburgerButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-controls={controlsId}
      aria-label={isOpen ? closeLabel : openLabel}
      data-open={isOpen}
      className={styles.hamburger}
    >
      <span className={styles.bars} aria-hidden="true">
        <span className={styles.bar} />
        <span className={styles.bar} />
        <span className={styles.bar} />
      </span>
    </button>
  );
}
