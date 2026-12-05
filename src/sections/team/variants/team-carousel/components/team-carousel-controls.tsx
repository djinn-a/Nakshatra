"use client";

// Single responsibility: Accessible dot pagination & Prev/Next buttons for Team Carousel.
import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "../styles/team-controls.module.css";

interface TeamCarouselControlsProps {
  count: number;
  activeIndex: number;
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onDotClick: (index: number) => void;
}

export function TeamCarouselControls({
  count, activeIndex, canPrev, canNext, onPrev, onNext, onDotClick,
}: Readonly<TeamCarouselControlsProps>) {
  return (
    <div className={styles.controls} role="group" aria-label="Carousel controls">
      <div className={styles.dots} role="tablist" aria-label="Team slides">
        {Array.from({ length: count }, (_, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-current={isActive ? "true" : undefined}
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => onDotClick(index)}
              className={`${styles.dot} ${isActive ? styles.dotActive : ""}`}
            />
          );
        })}
      </div>
      <div className={styles.arrows}>
        <button type="button" onClick={onPrev} disabled={!canPrev} className={styles.arrowBtn} aria-label="Previous team member">
          <ArrowLeft className={styles.icon} />
        </button>
        <button type="button" onClick={onNext} disabled={!canNext} className={styles.arrowBtn} aria-label="Next team member">
          <ArrowRight className={styles.icon} />
        </button>
      </div>
    </div>
  );
}
