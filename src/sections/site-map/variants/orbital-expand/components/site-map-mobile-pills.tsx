// Single responsibility: Mobile and tablet (<1024px) 2/3-column shimmering gold pill tray.

import type { SiteMapPillItem } from "../../../schema";
import mobileStyles from "../styles/site-map-mobile.module.css";
import { SiteMapIcon } from "./site-map-icon";

interface SiteMapMobilePillsProps {
  readonly pills: readonly SiteMapPillItem[];
}

export function SiteMapMobilePills({ pills }: SiteMapMobilePillsProps) {
  return (
    <div className={mobileStyles.mobileTray}>
      {pills.map((pill) => (
        <div key={pill.id} className={mobileStyles.mobilePillCard}>
          <span className={mobileStyles.mobilePillIconWrap}>
            <SiteMapIcon icon={pill.icon} />
          </span>
          <span className={mobileStyles.mobilePillLabel}>{pill.label}</span>
        </div>
      ))}
    </div>
  );
}
