"use client";
// Single responsibility: Mobile-only prev/next circular arrow controls for GranuleGridProducts carousel.
import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "../styles/granule-carousel.module.css";

interface Props {
  readonly onPrev: () => void;
  readonly onNext: () => void;
  readonly canScrollPrev: boolean;
  readonly canScrollNext: boolean;
}

export function CarouselNavigation({ onPrev, onNext, canScrollPrev, canScrollNext }: Readonly<Props>) {
  return (
    <div className={styles.navRow}>
      <button type="button" onClick={onPrev} disabled={!canScrollPrev} className={styles.navBtn} aria-label="Previous granule product">
        <ArrowLeft className={styles.navIcon} aria-hidden="true" />
      </button>
      <button type="button" onClick={onNext} disabled={!canScrollNext} className={styles.navBtn} aria-label="Next granule product">
        <ArrowRight className={styles.navIcon} aria-hidden="true" />
      </button>
    </div>
  );
}
