import type { CSSProperties, ReactNode, RefObject } from "react";
import styles from "../styles/infinite-slider.module.css";

interface InfiniteSliderProps {
  children: ReactNode;
  ariaLabel: string;
  speedSeconds: number;
  viewportRef: RefObject<HTMLDivElement | null>;
}

export function InfiniteSlider({
  children,
  ariaLabel,
  speedSeconds,
  viewportRef,
}: Readonly<InfiniteSliderProps>) {
  const sliderVars = {
    "--slider-duration": `${speedSeconds}s`,
  } as CSSProperties;

  return (
    <div
      ref={viewportRef}
      className={styles.viewport}
      style={sliderVars}
      role="region"
      aria-label={ariaLabel}
      tabIndex={0}
    >
      <div className={styles.track}>
        <div className={styles.sequence}>{children}</div>
        <div className={`${styles.sequence} ${styles.sequenceClone}`} aria-hidden="true" inert>
          {children}
        </div>
      </div>
    </div>
  );
}
