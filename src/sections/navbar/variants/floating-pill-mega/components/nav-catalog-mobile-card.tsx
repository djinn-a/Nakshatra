"use client";
import type { NavTheme } from "../types";
import { NAV_THEME_VARIANTS } from "../nav.variants";
import styles from "../styles/nav-core.module.css";
import { LearnMoreLink } from "./learn-more-link";
import { NavCatalogTrigger } from "./nav-catalog-trigger";

export interface NavCatalogMobileCardProps {
  title: string;
  description: string;
  imageSrc: string;
  href: string;
  learnMoreText: string;
  theme: NavTheme;
  onCardClick?: () => void;
  onNavigate?: () => void;
}

export function NavCatalogMobileCard({ title, description, imageSrc, href, learnMoreText, theme, onCardClick, onNavigate }: Readonly<NavCatalogMobileCardProps>) {
  const themeStyles = NAV_THEME_VARIANTS[theme];
  return (
    <div className="flex w-full items-center justify-start gap-3">
      <NavCatalogTrigger href={href} onCardClick={onCardClick} onNavigate={onNavigate} className={`relative shrink-0 overflow-hidden rounded ${styles.mobileThumbBox}`}>
        <img src={imageSrc} alt={title} className="h-full w-full object-cover" />
      </NavCatalogTrigger>
      <div className="flex min-w-0 flex-1 flex-col items-start justify-start gap-3">
        <NavCatalogTrigger href={href} onCardClick={onCardClick} onNavigate={onNavigate} className="flex w-full flex-col items-start justify-start gap-1 text-left">
          <span className={`w-full ${themeStyles.mobileCardTitle}`}>{title}</span>
          <span className={`w-full ${themeStyles.mobileCardDescription}`}>{description}</span>
        </NavCatalogTrigger>
        <LearnMoreLink href={href} text={learnMoreText} size="mobile" variant={themeStyles.mobileCardLearnMoreVariant} onClick={onNavigate} />
      </div>
    </div>
  );
}
