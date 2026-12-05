import type { CSSProperties } from "react";
import type { InfiniteSliderProps } from "../types";
import styles from "../styles/infinite-slider.module.css";

type SliderCssVars = CSSProperties & { "--slider-duration"?: string; "--slider-gap"?: string; "--slider-gap-desktop"?: string };

/** Pure-CSS infinite marquee rendering primary sequence + decorative clones translated by -50%. */
export function InfiniteSlider({
  children, ariaLabel, speedSeconds = 35, direction = "left", pauseOnHover = true,
  inertClones = true, responsiveMode = "all", repeatCount = 2, gap = "0px",
  desktopGap, viewportRef, className = "",
}: Readonly<InfiniteSliderProps>) {
  const cloneCount = Math.max(repeatCount, 2) - 1;
  const isDesktopOnly = responsiveMode === "desktop-only";
  const cssVars: SliderCssVars = { "--slider-duration": `${speedSeconds}s`, "--slider-gap": gap, "--slider-gap-desktop": desktopGap ?? gap };
  const viewportClass = [
    "relative flex w-full",
    isDesktopOnly
      ? "overflow-x-auto scroll-smooth snap-x snap-mandatory px-6 scroll-pl-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:px-0 md:scroll-pl-0 md:overflow-hidden md:snap-none motion-reduce:overflow-x-auto"
      : "overflow-hidden motion-reduce:overflow-x-auto",
    className,
  ].join(" ");
  const trackClass = [
    "flex w-max shrink-0",
    isDesktopOnly ? styles.animatedDesktopOnly : styles.animated,
    direction === "right" ? styles.directionRight : "",
    pauseOnHover ? styles.pauseOnHover : "",
  ].join(" ");
  const sequenceClass = [
    "flex shrink-0 items-stretch gap-[var(--slider-gap)] md:gap-[var(--slider-gap-desktop)]",
    isDesktopOnly ? "pr-0 md:pr-[var(--slider-gap-desktop)]" : "pr-[var(--slider-gap)] md:pr-[var(--slider-gap-desktop)]",
  ].join(" ");

  return (
    <div ref={viewportRef} className={viewportClass} style={cssVars} role="region" aria-label={ariaLabel} tabIndex={0}>
      <div className={trackClass}>
        <div className={sequenceClass}>{children}</div>
        {Array.from({ length: cloneCount }, (_, i) => (
          <div key={`clone-${i}`} className={`${sequenceClass} ${isDesktopOnly ? "hidden md:flex" : "flex"} motion-reduce:hidden`} aria-hidden="true" inert={inertClones || undefined}>{children}</div>
        ))}
      </div>
    </div>
  );
}
