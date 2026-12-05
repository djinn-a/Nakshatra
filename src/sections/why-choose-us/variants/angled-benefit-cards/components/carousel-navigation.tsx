"use client";
// Single responsibility: Mobile prev/next circular arrow controls for AngledBenefitCards carousel.

import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "../styles/angled-cards.module.css";

interface Props {
  onPrev: () => void;
  onNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
}

export function CarouselNavigation({ onPrev, onNext, canScrollPrev, canScrollNext }: Readonly<Props>) {
  return (
    <div className={styles.carouselNav}>
      <button type="button" onClick={onPrev} disabled={!canScrollPrev} className={styles.arrowBtn} aria-label="Previous benefit">
        <ArrowLeft className={styles.arrowIcon} aria-hidden="true" />
      </button>
      <button type="button" onClick={onNext} disabled={!canScrollNext} className={styles.arrowBtn} aria-label="Next benefit">
        <ArrowRight className={styles.arrowIcon} aria-hidden="true" />
      </button>
    </div>
  );
}
