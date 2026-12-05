"use client";
// Single responsibility: Mobile-only horizontal carousel arrow controls for GranuleWhyUs.
import { ArrowLeft, ArrowRight } from "lucide-react";
import nav from "../styles/granule-why-nav.module.css";

interface Props {
  readonly onPrev: () => void;
  readonly onNext: () => void;
  readonly canScrollPrev: boolean;
  readonly canScrollNext: boolean;
}

export function CarouselNavigation({ onPrev, onNext, canScrollPrev, canScrollNext }: Readonly<Props>) {
  return (
    <div className={nav.navRow}>
      <button type="button" onClick={onPrev} disabled={!canScrollPrev} className={nav.navBtn} aria-label="Previous benefit">
        <ArrowLeft className={nav.navIcon} aria-hidden="true" />
      </button>
      <button type="button" onClick={onNext} disabled={!canScrollNext} className={nav.navBtn} aria-label="Next benefit">
        <ArrowRight className={nav.navIcon} aria-hidden="true" />
      </button>
    </div>
  );
}
