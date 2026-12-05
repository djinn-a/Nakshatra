"use client";
// Single responsibility: Mobile-only horizontal carousel arrow controls for ArchBenefitCardsWhyChooseUs.

import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "../styles/arch-cards-nav.module.css";

interface Props {
  onPrev: () => void;
  onNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
}

export function CarouselNavigation({ onPrev, onNext, canScrollPrev, canScrollNext }: Readonly<Props>) {
  return (
    <div className={styles.navRow}>
      <button type="button" onClick={onPrev} disabled={!canScrollPrev} className={styles.navBtn} aria-label="Previous benefit">
        <ArrowLeft className={styles.navIcon} aria-hidden="true" />
      </button>
      <button type="button" onClick={onNext} disabled={!canScrollNext} className={styles.navBtn} aria-label="Next benefit">
        <ArrowRight className={styles.navIcon} aria-hidden="true" />
      </button>
    </div>
  );
}
