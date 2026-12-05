// Single responsibility: Accessible prev/next circular buttons for mobile Product Range carousel.
import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "../styles/products-carousel.module.css";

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
      <button type="button" onClick={onPrev} disabled={!canScrollPrev} className={styles.navBtn} aria-label="Previous product">
        <ArrowLeft className={styles.navIcon} aria-hidden="true" />
      </button>
      <button type="button" onClick={onNext} disabled={!canScrollNext} className={styles.navBtn} aria-label="Next product">
        <ArrowRight className={styles.navIcon} aria-hidden="true" />
      </button>
    </div>
  );
}
