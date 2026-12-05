// Single responsibility: Desktop 6-pill staggered radial orbit layer behind the map canvas.

import type { SiteMapPillItem } from "../../../schema";
import badgeStyles from "../styles/site-map-badge.module.css";
import trajStyles from "../styles/site-map-trajectory.module.css";
import { SiteMapIcon } from "./site-map-icon";

interface SiteMapOrbitPillsProps {
  readonly pills: readonly SiteMapPillItem[];
}

export function SiteMapOrbitPills({ pills }: SiteMapOrbitPillsProps) {
  return (
    <div className={trajStyles.pillsLayer}>
      {pills.map((pill) => {
        const iconEl = (
          <div className={badgeStyles.iconBadge}>
            <SiteMapIcon icon={pill.icon} />
          </div>
        );
        const labelEl = (
          <div className={badgeStyles.labelBadge}>
            <span className={badgeStyles.pillLabelText}>{pill.label}</span>
          </div>
        );
        const slotClass = trajStyles[pill.slot] ?? trajStyles.leftTop;
        return (
          <div key={pill.id} className={`${trajStyles.pillAnchor} ${slotClass}`}>
            <div className={badgeStyles.pillGroup}>
              {pill.side === "left" ? <>{labelEl}{iconEl}</> : <>{iconEl}{labelEl}</>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
