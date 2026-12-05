"use client";
// Single responsibility: Hero-white Slingshot icon with SVG SMIL droplet tail morph animation.
import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import { ArrowUpRight } from "lucide-react";
import styles from "../styles/cta-slingshot-icon.module.css";

const CIRCLE_PATH =
  "M57 21C57 32.598 47.598 42 36 42C24.402 42 15 32.598 15 21C15 9.40202 24.402 0 36 0C47.598 0 57 9.40202 57 21Z";
const DROPLET_PATH =
  "M57 21C57 32.598 47.598 42 36 42C24.402 42 0 32.598 0 21C0 9.40202 24.402 0 36 0C47.598 0 57 9.40202 57 21Z";

export interface CtaSlingshotIconProps {
  readonly isActive: boolean;
  readonly iconRef: RefObject<HTMLSpanElement | null>;
}

export function CtaSlingshotIcon({ isActive, iconRef }: CtaSlingshotIconProps) {
  const animateRef = useRef<SVGAnimateElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    if (isActive) {
      try { animateRef.current?.beginElement(); } catch { pathRef.current?.setAttribute("d", DROPLET_PATH); }
    } else {
      pathRef.current?.setAttribute("d", CIRCLE_PATH);
    }
  }, [isActive]);

  return (
    <span ref={iconRef} className={`${styles.iconTrack} ${isActive ? styles.iconTrackActive : ""}`.trim()} aria-hidden="true">
      <svg xmlns="http://www.w3.org/2000/svg" width="57" height="42" viewBox="0 0 57 42" fill="none" className={`${styles.dropletTail} ${isActive ? styles.dropletTailActive : ""}`.trim()}>
        <path ref={pathRef} fill="currentColor" d={CIRCLE_PATH} className={styles.dropletPath}>
          <animate ref={animateRef} attributeName="d" dur="1.45s" values={`${CIRCLE_PATH};${CIRCLE_PATH};${DROPLET_PATH};${DROPLET_PATH};${CIRCLE_PATH}`} keyTimes="0;0.38;0.56;0.85;1" keySplines="0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1" calcMode="spline" fill="freeze" begin="indefinite" />
        </path>
      </svg>
      <span className={styles.arrowCircle}>
        <ArrowUpRight size={16} strokeWidth={2.2} />
      </span>
    </span>
  );
}
