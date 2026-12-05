// Single responsibility: Default Salesforce sub-page hero data using strictly local images.
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../../schema";

export interface CollageBreadcrumbItem {
  label: string;
  href?: string;
}

export interface CollageHeroData {
  breadcrumbs: CollageBreadcrumbItem[];
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  mainImage: { src: string; alt: string };
  secondaryImage?: { src: string; alt: string };
}

export function resolveCollageHeroData(config: HeroConfig): CollageHeroData {
  const cfg = { ...HERO_DEFAULT_CONFIG, ...config };
  const isDefault = cfg.heroTitle === HERO_DEFAULT_CONFIG.heroTitle;
  const imgSrc =
    !isDefault && cfg.imageUrl?.startsWith("/assets/images/")
      ? cfg.imageUrl
      : "/assets/images/green-institutional-campus.webp";

  return {
    breadcrumbs: [
      { label: "Home", href: "#hero" },
      { label: "Solutions", href: "#solutions" },
      { label: "Salesforce", href: "#salesforce" },
      { label: "Sales" },
    ],
    eyebrow: isDefault ? "SALES" : cfg.heroTitle,
    title: isDefault ? "Make selling more focused and predictable" : cfg.visionHeading,
    description: isDefault
      ? "Create a clearer sales journey from lead to opportunity, improve pipeline visibility, and help revenue leaders forecast and sell with absolute institutional confidence."
      : cfg.visionBody,
    ctaLabel: "Discuss your sales priority",
    ctaHref: "#contact",
    mainImage: { src: imgSrc, alt: "Sales Cloud Overview" },
  };
}
