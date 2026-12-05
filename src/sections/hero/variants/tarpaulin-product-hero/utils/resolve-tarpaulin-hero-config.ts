// Single responsibility: Backward-safe config resolver for TarpaulinProductHero with Studio-native defaults.
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../../schema";

export interface TarpaulinBreadcrumbItem {
  readonly label: string;
  readonly href?: string;
  readonly isCurrent?: boolean;
}

export interface ResolvedTarpaulinHeroData {
  readonly breadcrumbItems: readonly TarpaulinBreadcrumbItem[];
  readonly title: string;
  readonly description: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly ctaText: string;
  readonly ctaHref: string;
}

const DEFAULT_BREADCRUMBS: readonly TarpaulinBreadcrumbItem[] = [
  { label: "HOME", href: "#top" },
  { label: "CATEGORY", href: "#category" },
  { label: "PLASTIC TARPAULIN", href: "#tarpaulin" },
  { label: "LDPE FILM", isCurrent: true },
];

export function resolveTarpaulinHeroConfig(config: HeroConfig): ResolvedTarpaulinHeroData {
  const c = { ...HERO_DEFAULT_CONFIG, ...config };
  const isDefaultTitle = !c.heroTitle || c.heroTitle === HERO_DEFAULT_CONFIG.heroTitle;
  const isDefaultBody = !c.visionBody || c.visionBody === HERO_DEFAULT_CONFIG.visionBody;
  const isDefaultImg = !c.imageUrl || c.imageUrl === HERO_DEFAULT_CONFIG.imageUrl;

  return {
    breadcrumbItems: DEFAULT_BREADCRUMBS,
    title: isDefaultTitle ? "LDPE Film" : c.heroTitle,
    description: isDefaultBody
      ? "As a trusted LDPE Film Manufacturer, we supply IS 2508:2024-certified flexible films for packaging, agriculture, construction and industrial applications."
      : c.visionBody,
    imageSrc: isDefaultImg ? "/assets/tarpaulin/ldpe-film-cutout.png" : c.imageUrl,
    imageAlt: isDefaultTitle ? "LDPE Film Rolls" : c.heroTitle,
    ctaText: "Request a Quote",
    ctaHref: "#contact",
  };
}
