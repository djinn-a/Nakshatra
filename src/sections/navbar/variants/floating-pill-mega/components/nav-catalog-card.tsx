"use client";
import type { NavTheme } from "../types";
import { NAV_THEME_VARIANTS } from "../nav.variants";
import styles from "../styles/nav-core.module.css";
import { LearnMoreLink } from "./learn-more-link";
import { NavCatalogMobileCard } from "./nav-catalog-mobile-card";
import { NavCatalogTrigger } from "./nav-catalog-trigger";

export interface NavCatalogCardProps {
  title: string;
  description: string;
  imageSrc: string;
  href: string;
  learnMoreText: string;
  theme: NavTheme;
  size: "desktop" | "mobile";
  onCardClick?: () => void;
  onNavigate?: () => void;
}

export function NavCatalogCard(props: Readonly<NavCatalogCardProps>) {
  if (props.size === "mobile") {
    return <NavCatalogMobileCard {...props} />;
  }
  const { title, description, imageSrc, href, learnMoreText, theme, onCardClick, onNavigate } = props;
  const themeStyles = NAV_THEME_VARIANTS[theme];

  return (
    <div className="group flex w-full min-w-0 items-center justify-start gap-4">
      <NavCatalogTrigger href={href} onCardClick={onCardClick} onNavigate={onNavigate} className={`relative shrink-0 overflow-hidden rounded-lg ${styles.desktopThumbBox}`}>
        <img src={imageSrc} alt={title} className="h-full w-full object-cover" />
      </NavCatalogTrigger>
      <div className="flex min-w-0 flex-1 flex-col items-start justify-start gap-5">
        <div className="flex w-full flex-col items-start justify-start gap-2">
          <NavCatalogTrigger href={href} onCardClick={onCardClick} onNavigate={onNavigate} className={`line-clamp-1 w-full text-left text-2xl font-semibold leading-8 transition-colors ${themeStyles.desktopCardTitle}`}>
            {title}
          </NavCatalogTrigger>
          <p className={`line-clamp-2 w-full text-base font-normal leading-6 ${themeStyles.desktopCardDescription}`}>
            {description}
          </p>
        </div>
        <LearnMoreLink href={href} text={learnMoreText} size="desktop" variant={themeStyles.desktopCardLearnMoreVariant} onClick={onNavigate} />
      </div>
    </div>
  );
}
