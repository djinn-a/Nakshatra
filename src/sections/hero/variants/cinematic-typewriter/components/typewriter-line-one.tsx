// Single responsibility: Renders Line 1 of the stage-up typewriter heading with smooth upward shift.
"use client";

import styles from "../styles/typewriter-heading.module.css";

interface TypewriterLineOneProps {
  readonly text: string;
  readonly isShifted: boolean;
}

export function TypewriterLineOne({ text, isShifted }: TypewriterLineOneProps) {
  return (
    <span className={`${styles.lineOne} ${isShifted ? styles.lineOneShifted : styles.lineOneResting}`}>
      {text}
    </span>
  );
}
