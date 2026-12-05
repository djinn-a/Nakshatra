// Single responsibility: Editorial header layer with Phase 4 fade-out choreography.

import headerStyles from "../styles/site-map-header.module.css";
import trackStyles from "../styles/site-map-track.module.css";

interface SiteMapHeaderProps {
  readonly title: string;
  readonly subtitle: string;
}

export function SiteMapHeader({ title, subtitle }: SiteMapHeaderProps) {
  return (
    <div className={trackStyles.headerLayer}>
      <div className={`${headerStyles.headerShift} ${headerStyles.headerFade} ${headerStyles.headerContent}`}>
        <div className={headerStyles.headerTitleWrap}>
          <h2 className={headerStyles.headerTitle}>{title}</h2>
        </div>
        <p className={headerStyles.headerSubtitle}>{subtitle}</p>
      </div>
    </div>
  );
}
