"use client";
import Link from "next/link";
import type { NavCtaConfig, NavTheme } from "../types";
import { NAV_THEME_VARIANTS, type CtaVariant } from "../nav.variants";

const CTA_VARIANT_CLASSES: Record<CtaVariant, string> = {
  "nav-cta-desktop-light":
    "inline-flex h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-[32px] bg-[#004AAD] px-6 py-3 text-center text-base font-bold leading-6 text-white transition-all active:scale-95",
  "nav-cta-desktop-blue":
    "inline-flex h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-[32px] bg-white px-6 py-3 text-center text-base font-bold leading-6 text-[#004AAD] transition-all active:scale-95",
  "nav-cta-mobile-light":
    "inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-[32px] bg-[#004AAD] px-4 py-2 text-sm font-semibold leading-[22px] text-white transition-all active:scale-95",
  "nav-cta-mobile-blue":
    "inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-[32px] bg-white px-4 py-2 text-sm font-semibold leading-[22px] text-[#004AAD] transition-all active:scale-95",
};

export interface CtaButtonProps {
  cta: NavCtaConfig;
  theme: NavTheme;
  size?: "desktop" | "mobile";
  asButton?: boolean;
  onClick?: () => void;
  className?: string;
}

export function CtaButton({ cta, theme, size = "desktop", asButton = false, onClick, className = "" }: Readonly<CtaButtonProps>) {
  const themeStyles = NAV_THEME_VARIANTS[theme];
  const variant = size === "mobile" ? themeStyles.mobileCtaVariant : themeStyles.desktopCtaVariant;
  const classes = `${CTA_VARIANT_CLASSES[variant]} ${className}`.trim();

  if (asButton) {
    return (
      <button type="button" onClick={onClick} className={`cursor-pointer ${classes}`}>
        {cta.label}
      </button>
    );
  }
  return <Link href={cta.href} onClick={onClick} className={classes}>{cta.label}</Link>;
}
