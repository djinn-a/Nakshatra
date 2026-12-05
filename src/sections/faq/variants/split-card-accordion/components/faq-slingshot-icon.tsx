"use client";
// Single responsibility: Slingshot button animated droplet icon with SMIL morph for FAQ CTA.

import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import styles from "../styles/faq-slingshot-icon.module.css";

const CIRCLE = "M57 21C57 32.598 47.598 42 36 42C24.402 42 15 32.598 15 21C15 9.40202 24.402 0 36 0C47.598 0 57 9.40202 57 21Z";
const DROPLET = "M57 21C57 32.598 47.598 42 36 42C24.402 42 0 32.598 0 21C0 9.40202 24.402 0 36 0C47.598 0 57 9.40202 57 21Z";

interface Props {
  isActive: boolean;
  iconRef: RefObject<HTMLSpanElement | null>;
}

export function FaqSlingshotIcon({ isActive, iconRef }: Readonly<Props>) {
  const animateRef = useRef<SVGAnimateElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    if (!isActive) { pathRef.current?.setAttribute("d", CIRCLE); return; }
    try { animateRef.current?.beginElement(); } catch { pathRef.current?.setAttribute("d", DROPLET); }
  }, [isActive]);

  return (
    <span ref={iconRef} className={`${styles.iconTrack} ${isActive ? styles.iconTrackActive : ""}`.trim()} aria-hidden="true">
      <svg xmlns="http://www.w3.org/2000/svg" width="57" height="42" viewBox="0 0 57 42" fill="none" className={`${styles.dropletTail} ${isActive ? styles.dropletTailActive : ""}`.trim()}>
        <path ref={pathRef} fill="currentColor" d={CIRCLE} className={styles.dropletPath}>
          <animate ref={animateRef} attributeName="d" dur="1.45s" values={`${CIRCLE};${CIRCLE};${DROPLET};${DROPLET};${CIRCLE}`} keyTimes="0;0.38;0.56;0.85;1" keySplines="0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1" calcMode="spline" fill="freeze" begin="indefinite" />
        </path>
      </svg>
      <span className={styles.iconCircle}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={styles.arrowSvg}>
          <path d="M3.5 8h9m0 0-3.5-3.5M12.5 8 9 11.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </span>
  );
}
