"use client";
// Single responsibility: Accessible previous/next circular arrow controls for mobile/tablet Products carousel.
import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "../styles/products-carousel.module.css";

export interface CarouselNavigationProps {
  readonly onPrev: () => void;
  readonly onNext: () => void;
  readonly canScrollPrev: boolean;
  readonly canScrollNext: boolean;
}

export function CarouselNavigation({ onPrev, onNext, canScrollPrev, canScrollNext }: CarouselNavigationProps) {
  return (
    <div className={styles.nav}>
      <button type="button" onClick={onPrev} disabled={!canScrollPrev} className={styles.arrowBtn} aria-label="Previous pipe product">
        <ArrowLeft size={20} aria-hidden="true" />
      </button>
      <button type="button" onClick={onNext} disabled={!canScrollNext} className={styles.arrowBtn} aria-label="Next pipe product">
        <ArrowRight size={20} aria-hidden="true" />
      </button>
    </div>
  );
}
