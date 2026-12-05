// Single responsibility: SMIL liquid droplet morph tail & CTA arrow icon for Split Pebble Form.
"use client";

import { useEffect, useRef, type RefObject } from "react";
import { CIRCLE_PATH, DROPLET_PATH } from "../constants/slingshot.constants";
import styles from "../styles/slingshot-cta.module.css";

interface SlingshotDropletIconProps {
  src: string;
  isActive: boolean;
  iconRef: RefObject<HTMLSpanElement | null>;
}

const SPLINES = "0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1";
const MORPH_VALUES = `${CIRCLE_PATH};${CIRCLE_PATH};${DROPLET_PATH};${DROPLET_PATH};${CIRCLE_PATH}`;

export function SlingshotDropletIcon({
  src,
  isActive,
  iconRef,
}: Readonly<SlingshotDropletIconProps>) {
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
        <path ref={pathRef} fill="currentColor" d={CIRCLE_PATH}>
          <animate ref={animateRef} attributeName="d" dur="1.45s" values={MORPH_VALUES} keyTimes="0;0.38;0.56;0.85;1" keySplines={SPLINES} calcMode="spline" fill="freeze" begin="indefinite" />
        </path>
      </svg>
      <img src={src} alt="" width={36} height={36} className={styles.arrowImg} />
    </span>
  );
}
