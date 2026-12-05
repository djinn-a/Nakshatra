// Single responsibility: SMIL liquid droplet morph tail and inline circular arrow badge for Slingshot CTA.
"use client";

import { useEffect, useRef, type RefObject } from "react";
import { CIRCLE_PATH, DROPLET_PATH } from "../constants/slingshot.constants";
import styles from "../styles/slingshot-icon.module.css";

interface SlingshotCtaIconProps {
  isActive: boolean;
  iconRef: RefObject<HTMLSpanElement | null>;
}

const SPLINES = "0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1";
const MORPH_VALUES = `${CIRCLE_PATH};${CIRCLE_PATH};${DROPLET_PATH};${DROPLET_PATH};${CIRCLE_PATH}`;

export function SlingshotCtaIcon({ isActive, iconRef }: Readonly<SlingshotCtaIconProps>) {
  const animateRef = useRef<SVGAnimateElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    if (!isActive) {
      pathRef.current?.setAttribute("d", CIRCLE_PATH);
      return;
    }
    try {
      animateRef.current?.beginElement();
    } catch {
      pathRef.current?.setAttribute("d", DROPLET_PATH);
    }
  }, [isActive]);

  return (
    <span ref={iconRef} className={`${styles.iconTrack} ${isActive ? styles.iconTrackActive : ""}`.trim()} aria-hidden="true">
      <svg xmlns="http://www.w3.org/2000/svg" width="57" height="42" viewBox="0 0 57 42" fill="none" className={`${styles.dropletTail} ${isActive ? styles.dropletTailActive : ""}`.trim()}>
        <path ref={pathRef} fill="currentColor" d={CIRCLE_PATH} className={styles.dropletPath}>
          <animate ref={animateRef} attributeName="d" dur="1.45s" values={MORPH_VALUES} keyTimes="0;0.38;0.56;0.85;1" keySplines={SPLINES} calcMode="spline" fill="freeze" begin="indefinite" />
        </path>
      </svg>
      <span className={styles.arrowBadge}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </span>
  );
}
