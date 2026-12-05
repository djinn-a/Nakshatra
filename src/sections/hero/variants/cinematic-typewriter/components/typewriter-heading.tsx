// Single responsibility: Bottom-left cinematic heading dock orchestrating the 2-line stage-up typewriter.
"use client";

import { useRef } from "react";
import type { TypewriterPhrase } from "../constants/typewriter-hero.data";
import { useStageUpTypewriter } from "../hooks/use-stage-up-typewriter";
import styles from "../styles/typewriter-heading.module.css";
import { TypewriterLineOne } from "./typewriter-line-one";
import { TypewriterLineTwo } from "./typewriter-line-two";

interface TypewriterHeadingProps {
  readonly phrases: readonly TypewriterPhrase[];
}

export function TypewriterHeading({ phrases }: TypewriterHeadingProps) {
  const dockRef = useRef<HTMLDivElement>(null);
  const { line1, line2, isShifted, isExiting, fullLabel } = useStageUpTypewriter(phrases, dockRef);

  return (
    <div ref={dockRef} className={styles.headingDock}>
      <div className={styles.headingContainer}>
        <div className={styles.headingColumn}>
          <h1
            aria-label={fullLabel}
            className={`${styles.heading} ${isExiting ? styles.headingExiting : styles.headingVisible}`}
          >
            <TypewriterLineOne text={line1} isShifted={isShifted} />
            <TypewriterLineTwo text={line2} isShifted={isShifted} />
          </h1>
        </div>
      </div>
    </div>
  );
}
