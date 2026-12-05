export type NavTheme = "light" | "blue";
export interface NavLogoConfig { href: string; lightSrc: string; blueSrc: string; alt: string; ariaLabel: string; }
export interface NavCtaConfig { label: string; href: string; }
export interface NavA11yLabels { openMenu: string; closeMenu: string; backToCategories: string; }

export interface NavProductItem {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  learnMoreHref: string;
}

export interface NavCategoryItem {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  href: string;
  products: NavProductItem[];
}

export interface NavItem {
  id: string;
  label: string;
  mobileLabel: string;
  href: string;
  hasMegaMenu?: boolean;
}

export interface NavData {
  logo: NavLogoConfig;
  cta: NavCtaConfig;
  categorySidebarHeading: string;
  categorySidebarHref: string;
  learnMoreText: string;
  items: NavItem[];
  categories: NavCategoryItem[];
  a11y: NavA11yLabels;
}

export type SocialPlatform = "facebook" | "instagram" | "linkedin" | "youtube";
export interface SocialLink { platform: SocialPlatform; url: string; }
export interface ContactInfo { locationLabel: string; locations: string[]; emailLabel: string; email?: string; socials: SocialLink[]; }
