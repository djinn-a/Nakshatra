"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "../styles/controls.module.css";

interface CarouselControlsProps {
  count: number;
  activeIndex: number;
  onPrev: () => void;
  onNext: () => void;
  onDotClick: (index: number) => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
  className?: string;
}

export function CarouselControls({
  count, activeIndex, onPrev, onNext, onDotClick, canScrollPrev, canScrollNext, className = "",
}: CarouselControlsProps) {
  return (
    <div className={`${styles.controls} ${className}`} role="group" aria-label="Carousel controls">
      <div className={styles.dots} role="tablist" aria-label="Slides">
        {Array.from({ length: count }, (_, idx) => (
          <button
            key={idx}
            type="button"
            role="tab"
            aria-selected={idx === activeIndex}
            aria-label={`Go to slide ${idx + 1}`}
            onClick={() => onDotClick(idx)}
            className={`${styles.dot} ${idx === activeIndex ? styles.dotActive : ""}`}
          />
        ))}
      </div>
      <div className={styles.navBtns}>
        <button type="button" onClick={onPrev} disabled={!canScrollPrev} className={styles.navBtn} aria-label="Scroll recognition left">
          <ArrowLeft className={styles.icon} />
        </button>
        <button type="button" onClick={onNext} disabled={!canScrollNext} className={styles.navBtn} aria-label="Scroll recognition right">
          <ArrowRight className={styles.icon} />
        </button>
      </div>
    </div>
  );
}
