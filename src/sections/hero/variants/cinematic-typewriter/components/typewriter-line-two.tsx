// Single responsibility: Renders the italic gold Line 2 once Line 1 completes its stage-up shift.
"use client";

import styles from "../styles/typewriter-heading.module.css";

interface TypewriterLineTwoProps {
  readonly text: string;
  readonly isShifted: boolean;
}

export function TypewriterLineTwo({ text, isShifted }: TypewriterLineTwoProps) {
  if (!isShifted) return null;
  return <span className={styles.lineTwo}>{text}</span>;
}
