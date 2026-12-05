"use client";
import Link from "next/link";
import type { NavLogoConfig, NavTheme } from "../types";
import { NAV_THEME_VARIANTS } from "../nav.variants";

export interface LogoProps {
  logo: NavLogoConfig;
  theme: NavTheme;
  onClick?: () => void;
  className?: string;
}

export function Logo({ logo, theme, onClick, className = "" }: Readonly<LogoProps>) {
  const themeStyles = NAV_THEME_VARIANTS[theme];
  return (
    <Link
      href={logo.href}
      onClick={onClick}
      className={`inline-flex max-w-[250px] shrink-0 items-center ${className}`.trim()}
      aria-label={logo.ariaLabel}
    >
      <span className={themeStyles.logoLightVisibility}>
        <img src={logo.lightSrc} alt={logo.alt} className="h-8 w-auto object-contain lg:h-10" />
      </span>
      <span className={themeStyles.logoBlueVisibility}>
        <img src={logo.blueSrc} alt={logo.alt} className="h-8 w-auto object-contain lg:h-10" />
      </span>
    </Link>
  );
}
