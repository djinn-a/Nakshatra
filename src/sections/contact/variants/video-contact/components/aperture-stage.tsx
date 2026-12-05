"use client";

// Single responsibility: Renders the sticky expanding aperture stage, backdrop image, scrim, and SVG cutout masks.

import { useRef, type CSSProperties, type ReactNode } from "react";
import { DESKTOP_CUTOUT_PATH, MOBILE_CUTOUT_PATH } from "../constants/contact-data";
import { useApertureScrollFallback } from "../hooks/use-aperture-scroll-fallback";
import fbStyles from "../styles/aperture-fallback.module.css";
import morphStyles from "../styles/aperture-morph.module.css";
import trackStyles from "../styles/aperture-track.module.css";

interface ApertureStageProps {
  readonly label: string;
  readonly imageUrl: string;
  readonly themeVars: CSSProperties;
  readonly children: ReactNode;
}

export function ApertureStage({ label, imageUrl, themeVars, children }: ApertureStageProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  useApertureScrollFallback(sectionRef);

  return (
    <section ref={sectionRef} aria-label={label} style={themeVars} className={`${trackStyles.track} ${fbStyles.fbTrack}`}>
      <div className={`${trackStyles.stage} ${fbStyles.fbStage}`}>
        <div className={`${morphStyles.shape} ${fbStyles.fbShape} flex items-center justify-center`}>
          <img src={imageUrl} alt="" aria-hidden="true" loading="lazy" decoding="async" className={`${morphStyles.media} ${fbStyles.fbMedia}`} />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 transition-colors duration-300" style={{ background: "var(--vc-scrim, rgba(0, 0, 0, 0.22))" }} />
          <div data-fs-overlay className={`${trackStyles.overlayLayer} ${fbStyles.fbOverlay}`}>{children}</div>
          <svg aria-hidden="true" viewBox="0 0 1298 444" preserveAspectRatio="none" className={`${morphStyles.desktopMask} ${fbStyles.fbMask} pointer-events-none absolute -inset-1 z-30 h-[calc(100%+8px)] w-[calc(100%+8px)] overflow-visible`}>
            <path fillRule="evenodd" d={DESKTOP_CUTOUT_PATH} className={morphStyles.desktopPath} />
          </svg>
          <svg aria-hidden="true" viewBox="0 0 363 356" preserveAspectRatio="none" className={`${morphStyles.mobileMask} ${fbStyles.fbMask} pointer-events-none absolute -inset-px z-30 h-[calc(100%+2px)] w-[calc(100%+2px)]`}>
            <path fillRule="evenodd" d={MOBILE_CUTOUT_PATH} className={morphStyles.mobilePath} />
          </svg>
        </div>
      </div>
    </section>
  );
}
