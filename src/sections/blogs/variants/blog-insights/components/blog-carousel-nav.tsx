"use client";
// Single responsibility: Mobile-only circular prev/next carousel navigation controls.
import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "../styles/blog-list.module.css";

interface Props {
  readonly onPrev: () => void;
  readonly onNext: () => void;
  readonly canScrollPrev: boolean;
  readonly canScrollNext: boolean;
}

export function BlogCarouselNav({ onPrev, onNext, canScrollPrev, canScrollNext }: Props) {
  return (
    <div className={styles.nav}>
      <button
        type="button"
        onClick={onPrev}
        disabled={!canScrollPrev}
        className={styles.navBtn}
        aria-label="Previous blog article"
      >
        <ArrowLeft className={styles.navIcon} aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={!canScrollNext}
        className={styles.navBtn}
        aria-label="Next blog article"
      >
        <ArrowRight className={styles.navIcon} aria-hidden="true" />
      </button>
    </div>
  );
}
