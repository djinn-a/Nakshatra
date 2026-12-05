export type LearnMoreVariant = "primary" | "white" | "muted";
export type CtaVariant =
  | "nav-cta-desktop-light"
  | "nav-cta-desktop-blue"
  | "nav-cta-mobile-light"
  | "nav-cta-mobile-blue";

export interface NavThemeConfig {
  navContainer: string;
  logoLightVisibility: string;
  logoBlueVisibility: string;
  desktopCtaVariant: CtaVariant;
  mobileCtaVariant: CtaVariant;
  desktopLinkActive: string;
  desktopLinkIdle: string;
  megaMenuSidebarHeading: string;
  megaMenuCategoryActive: string;
  megaMenuCategoryIdle: string;
  desktopCardTitle: string;
  desktopCardDescription: string;
  desktopCardLearnMoreVariant: LearnMoreVariant;
  mobileDrawerBg: string;
  mobileIconButton: string;
  mobileItemText: string;
  mobileItemBorder: string;
  mobileCardTitle: string;
  mobileCardDescription: string;
  mobileCardLearnMoreVariant: LearnMoreVariant;
}
