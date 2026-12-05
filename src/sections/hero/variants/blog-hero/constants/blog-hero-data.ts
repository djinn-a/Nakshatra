// Single responsibility: Default BlogHero copy & backward-safe HeroConfig resolver.
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../../schema";

export interface BlogHeroData {
  readonly titleLines: readonly [string, string];
  readonly subtitle: string;
  readonly searchPlaceholder: string;
  readonly searchButtonAriaLabel: string;
  readonly bannerImageSrc: string;
  readonly bannerImageAlt: string;
}

const DEFAULT_DATA: BlogHeroData = {
  titleLines: ["See Our Vision", "in Our Work"],
  subtitle:
    "Insights, updates and expert perspectives on polymer engineering, industrial compliance, and piping infrastructure.",
  searchPlaceholder: "Search blogs...",
  searchButtonAriaLabel: "Search blogs",
  bannerImageSrc: "/assets/images/scenic-foothills-highway.webp",
  bannerImageAlt: "Team collaborating on industrial engineering insights",
};

function splitTitleLines(raw: string): readonly [string, string] {
  const parts = raw.split("\n").map((p) => p.trim()).filter(Boolean);
  if (parts.length >= 2) return [parts[0], parts.slice(1).join(" ")];
  const words = raw.trim().split(/\s+/);
  if (words.length <= 2) return [raw.trim(), ""];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

export function resolveBlogHeroData(config: HeroConfig): BlogHeroData {
  const isDefaultTitle = config.heroTitle === HERO_DEFAULT_CONFIG.heroTitle;
  const titleLines = isDefaultTitle ? DEFAULT_DATA.titleLines : splitTitleLines(config.heroTitle);
  const subtitle =
    config.visionBody === HERO_DEFAULT_CONFIG.visionBody ? DEFAULT_DATA.subtitle : config.visionBody;
  const bannerImageSrc =
    config.imageUrl === HERO_DEFAULT_CONFIG.imageUrl ? DEFAULT_DATA.bannerImageSrc : config.imageUrl;
  return { ...DEFAULT_DATA, titleLines, subtitle, bannerImageSrc };
}
