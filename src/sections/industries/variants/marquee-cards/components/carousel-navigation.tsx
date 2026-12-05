"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "../styles/industries-carousel.module.css";

interface CarouselNavigationProps {
  onPrev: () => void;
  onNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
}

export function CarouselNavigation({
  onPrev,
  onNext,
  canScrollPrev,
  canScrollNext,
}: Readonly<CarouselNavigationProps>) {
  return (
    <div className={styles.nav}>
      <button
        type="button"
        onClick={onPrev}
        disabled={!canScrollPrev}
        className={styles.navBtn}
        aria-label="Previous industry"
      >
        <ArrowLeft className={styles.navIcon} aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={!canScrollNext}
        className={styles.navBtn}
        aria-label="Next industry"
      >
        <ArrowRight className={styles.navIcon} aria-hidden="true" />
      </button>
    </div>
  );
}
