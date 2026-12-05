// Single responsibility: Self-contained inline double-leaf botanical sprout SVG for the FAQ pill badge.

import styles from "../styles/faq-badge.module.css";

export function FaqBadgeIcon() {
  return (
    <span aria-hidden="true" className="inline-flex size-6 shrink-0 items-center justify-center">
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${styles.badgeSproutAccent} size-5 shrink-0`}
      >
        <path
          d="M12 21V11M12 11C12 6.8 15.2 4 19.5 4C19.5 8.2 16.5 11 12 11ZM12 13.5C12 9.8 9.2 7.2 5 7.2C5 11 7.8 13.5 12 13.5Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
