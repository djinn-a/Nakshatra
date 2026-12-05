"use client";
// Single responsibility: Slingshot droplet morphing icon for GranuleProductHero CTA button.
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import iconStyles from "../styles/granule-hero-slingshot-icon.module.css";

const CIRCLE = "M57 21C57 32.598 47.598 42 36 42C24.402 42 15 32.598 15 21C15 9.40202 24.402 0 36 0C47.598 0 57 9.40202 57 21Z";
const DROPLET = "M57 21C57 32.598 47.598 42 36 42C24.402 42 0 32.598 0 21C0 9.40202 24.402 0 36 0C47.598 0 57 9.40202 57 21Z";

interface Props {
  readonly isActive: boolean;
  readonly iconRef: React.RefObject<HTMLSpanElement | null>;
}

export function GranuleHeroCtaIcon({ isActive, iconRef }: Readonly<Props>) {
  const animRef = useRef<SVGAnimateElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    if (isActive) {
      try { animRef.current?.beginElement(); } catch { pathRef.current?.setAttribute("d", DROPLET); }
    } else {
      pathRef.current?.setAttribute("d", CIRCLE);
    }
  }, [isActive]);

  return (
    <span ref={iconRef} className={`${iconStyles.iconTrack} ${isActive ? iconStyles.iconTrackActive : ""}`.trim()} aria-hidden="true">
      <svg width="57" height="42" viewBox="0 0 57 42" fill="none" className={`${iconStyles.dropletTail} ${isActive ? iconStyles.dropletTailActive : ""}`.trim()}>
        <path ref={pathRef} fill="currentColor" d={CIRCLE} className={iconStyles.dropletPath}>
          <animate ref={animRef} attributeName="d" dur="1.45s" values={`${CIRCLE};${CIRCLE};${DROPLET};${DROPLET};${CIRCLE}`} keyTimes="0;0.38;0.56;0.85;1" keySplines="0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1" calcMode="spline" fill="freeze" begin="indefinite" />
        </path>
      </svg>
      <span className={iconStyles.iconCircle}>
        <ArrowRight className={iconStyles.arrowGlyph} />
      </span>
    </span>
  );
}
