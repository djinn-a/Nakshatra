"use client";

import { useId } from "react";
import { playfair } from "@/lib/fonts";
import fbStyles from "../styles/arch-hero-fallback.module.css";
import typoStyles from "../styles/arch-hero-typography.module.css";
import veilStyles from "../styles/arch-portal-veil.module.css";

export function ArchPortalVeil({ title }: { readonly title: string }) {
  const uid = useId().replace(/:/g, "");
  const clipId = `arch-outside-clip-${uid}`;

  return (
    <div aria-hidden="true" className={`${veilStyles.archScaleRig} ${fbStyles.fbArchRig} select-none`}>
      <div className={veilStyles.archWindow}>
        <svg viewBox="0 0 300 365" className="block h-full w-full overflow-visible">
          <defs>
            <clipPath id={clipId} clipPathUnits="objectBoundingBox">
              <path
                clipRule="evenodd"
                d="M -0.05 -0.25 H 1.05 V 1.25 H -0.05 Z M 0.333333 1.75 L 0.333333 0.442466 A 0.166667 1.191781 0 0 1 0.666667 0.442466 L 0.666667 1.75 Z"
              />
            </clipPath>
          </defs>
          <path
            fillRule="evenodd"
            fill="var(--arch-bg, #f5f2ea)"
            d="M -2400 -2400 H 2700 V 2765 H -2400 Z M 0 365 L 0 174 A 150 174 0 0 1 300 174 L 300 365 Z"
          />
        </svg>
        <div className={typoStyles.outsideClipBox} style={{ clipPath: `url(#${clipId})` }}>
          <span className={`${playfair.className} ${typoStyles.titleGlyphs} ${typoStyles.outsideGreenTitle} ${fbStyles.fbOutsideTitle}`}>
            {title}
          </span>
        </div>
      </div>
    </div>
  );
}
