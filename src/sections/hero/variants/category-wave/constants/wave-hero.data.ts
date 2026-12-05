// Single responsibility: Category Wave Hero defaults, breadcrumbs, client badge, and 4-stat strip.
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../../schema";

export interface WaveBreadcrumbItem { label: string; href?: string; isCurrent?: boolean; }
export interface WaveStatItem { value: string; label: string; }
export interface WaveClientBadge { count: string; label: string; initials: readonly string[]; }
export interface WaveResolvedCopy {
  breadcrumbs: readonly WaveBreadcrumbItem[];
  title: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  imageUrl: string;
  imageAlt: string;
  clientBadge: WaveClientBadge;
  stats: readonly WaveStatItem[];
}

export const WAVE_DEFAULT_IMAGE = "/assets/images/scenic-foothills-highway.webp";
const DEFAULT_BREADCRUMBS: readonly WaveBreadcrumbItem[] = [
  { label: "HOME", href: "#" },
  { label: "CATEGORY", href: "#" },
  { label: "PIPES", isCurrent: true },
];
const DEFAULT_STATS: readonly WaveStatItem[] = [
  { value: "30+", label: "Years of manufacturing" },
  { value: "5+", label: "Product Lines Offered" },
  { value: "4+", label: "Industries We Serve" },
  { value: "2", label: "Manufacturing Locations" },
];
const DEFAULT_BADGE: WaveClientBadge = {
  count: "100+",
  label: "Client Served",
  initials: ["YP", "IN", "AG", "TC"],
};

export function resolveWaveHeroCopy(c: HeroConfig): WaveResolvedCopy {
  const isDefault = c.heroTitle === HERO_DEFAULT_CONFIG.heroTitle;
  const title = isDefault ? "Pipes That Keep Progress Moving" : c.heroTitle;
  const description = c.visionBody === HERO_DEFAULT_CONFIG.visionBody
    ? "From water supply and irrigation to drainage and telecom, we provide HDPE, MDPE, PLB ducts and agricultural pipes to help businesses meet their specific project requirements."
    : c.visionBody;
  const imageUrl = c.imageUrl === HERO_DEFAULT_CONFIG.imageUrl ? WAVE_DEFAULT_IMAGE : c.imageUrl;
  return {
    breadcrumbs: DEFAULT_BREADCRUMBS, title, description, ctaText: "Request a Quote", ctaLink: "#contact",
    imageUrl, imageAlt: "Industrial piping and infrastructure manufacturing showcase",
    clientBadge: DEFAULT_BADGE, stats: DEFAULT_STATS,
  };
}
