// Single responsibility: Default HDPE Granule Hero content & backward-safe HeroConfig resolver.
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../../schema";

export interface GranuleBreadcrumbItem { readonly label: string; readonly href?: string; readonly isCurrent?: boolean; }
export interface GranuleHeroStat { readonly value: string; readonly label: string; }
export interface GranuleHeroData {
  readonly breadcrumbItems: readonly GranuleBreadcrumbItem[];
  readonly title: string;
  readonly description: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly statsBgSrc: string;
  readonly ctaText: string;
  readonly ctaHref: string;
  readonly stats: readonly GranuleHeroStat[];
}

const DEFAULT_DATA: GranuleHeroData = {
  breadcrumbItems: [
    { label: "HOME", href: "#home" },
    { label: "CATEGORY", href: "#category" },
    { label: "PLASTIC GRANULE", href: "#plastic-granule" },
    { label: "HDPE GRANULE", isCurrent: true },
  ],
  title: "HDPE Granule",
  description:
    "Built for strength and rigidity, our HDPE granules help manufacturers produce pipes, sturdy containers and moulded components for demanding applications.",
  imageSrc: "/assets/granules/hero-banner-hdpe.webp",
  imageAlt: "HDPE Granule colorful polymer bowls and bags",
  statsBgSrc: "/assets/granules/hero-stats-bg.webp",
  ctaText: "Request a Quote",
  ctaHref: "#contactus",
  stats: [
    { value: "30+", label: "Years Established" },
    { value: "21,000+", label: "TPA Capacity" },
    { value: "2", label: "Manufacturing Sites" },
    { value: "7", label: "Granule Categories" },
  ],
};

export function resolveGranuleHeroData(config: HeroConfig): GranuleHeroData {
  const title = config.heroTitle === HERO_DEFAULT_CONFIG.heroTitle ? DEFAULT_DATA.title : config.heroTitle;
  const description = config.visionBody === HERO_DEFAULT_CONFIG.visionBody ? DEFAULT_DATA.description : config.visionBody;
  const imageSrc = config.imageUrl === HERO_DEFAULT_CONFIG.imageUrl ? DEFAULT_DATA.imageSrc : config.imageUrl;
  const breadcrumbItems = DEFAULT_DATA.breadcrumbItems.map((item, idx, arr) =>
    idx === arr.length - 1 ? { ...item, label: title.toUpperCase() } : item,
  );
  return { ...DEFAULT_DATA, breadcrumbItems, title, description, imageSrc, imageAlt: title };
}
