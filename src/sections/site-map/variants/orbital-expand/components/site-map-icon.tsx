// Single responsibility: Render exact vector SVG icons for site map feature pills.

import type { SiteMapIconId } from "../../../schema";
import { SITE_MAP_ICON_PATHS as P } from "../constants/site-map-icons.data";
import badgeStyles from "../styles/site-map-badge.module.css";

interface SiteMapIconProps {
  readonly icon: SiteMapIconId;
}

export function SiteMapIcon({ icon }: SiteMapIconProps) {
  return (
    <svg viewBox="60 60 56 56" fill="none" aria-hidden="true" className={badgeStyles.iconSvg}>
      {icon === "plots" && <path d={P.plots} fill="currentColor" />}
      {icon === "shops" && <path d={P.shops} fill="currentColor" />}
      {icon === "landscaped" && <path d={P.landscaped} fill="currentColor" />}
      {icon === "temple" && (
        <path d={P.temple} stroke="currentColor" strokeWidth="4.67" strokeLinecap="round" strokeLinejoin="round" />
      )}
      {icon === "entrance" && (
        <g stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <path d={P.entranceLeft} />
          <path d={P.entranceRight} />
          <path d={P.entranceGate} />
        </g>
      )}
      {icon === "park" && (
        <>
          <path opacity="0.2" d={P.parkCanopyFill} fill="currentColor" />
          <path opacity="0.2" d={P.parkBaseFill} fill="currentColor" />
          <g stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <path d={P.parkCanopyStroke} />
            <path d={P.parkTrunkAndBench} />
            <path d={P.parkBaseLine} />
          </g>
        </>
      )}
    </svg>
  );
}
