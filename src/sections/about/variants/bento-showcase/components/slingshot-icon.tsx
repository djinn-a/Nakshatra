"use client";
// Single responsibility: SMIL morphing droplet tail + circular arrow emblem for the Slingshot CTA.

import type { RefObject } from "react";
import { CIRCLE_PATH, DROPLET_PATH } from "../constants/slingshot-paths";
import dropletStyles from "../styles/slingshot-droplet.module.css";
import iconStyles from "../styles/slingshot-icon.module.css";

export interface SlingshotIconProps {
  readonly iconRef: RefObject<HTMLSpanElement | null>;
  readonly animateRef: RefObject<SVGAnimateElement | null>;
  readonly pathRef: RefObject<SVGPathElement | null>;
  readonly isActive: boolean;
}

export function SlingshotIcon({ iconRef, animateRef, pathRef, isActive }: SlingshotIconProps) {
  return (
    <span ref={iconRef} className={`${iconStyles.iconTrack} ${isActive ? iconStyles.iconTrackActive : ""}`.trim()} aria-hidden="true">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="57"
        height="42"
        viewBox="0 0 57 42"
        fill="none"
        className={`${dropletStyles.dropletTail} ${isActive ? dropletStyles.dropletTailActive : ""}`.trim()}
      >
        <path ref={pathRef} fill="currentColor" d={CIRCLE_PATH} className={dropletStyles.dropletPath}>
          <animate
            ref={animateRef}
            attributeName="d"
            dur="1.45s"
            values={`${CIRCLE_PATH};${CIRCLE_PATH};${DROPLET_PATH};${DROPLET_PATH};${CIRCLE_PATH}`}
            keyTimes="0;0.38;0.56;0.85;1"
            keySplines="0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1"
            calcMode="spline"
            fill="freeze"
            begin="indefinite"
          />
        </path>
      </svg>
      <svg viewBox="0 0 36 36" fill="none" className="h-7 w-7 shrink-0 md:h-8 md:w-8 lg:h-9 lg:w-9">
        <circle cx="18" cy="18" r="18" fill="#FFFFFF" />
        <path d="M13 18H23M23 18L18.5 13.5M23 18L18.5 22.5" stroke="#004AAD" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
