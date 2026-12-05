// Single responsibility: Curved Split Hero defaults, typed stats, and dynamic 3-line heading splitter.
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../../schema";

export interface CurvedStatItem { value: string; label: string; }
export interface CurvedHeadingLines { line1: string; line2: string; line3: string; }
export interface CurvedResolvedCopy {
  sectionLabel: string;
  heading: CurvedHeadingLines;
  description: string;
  ctaText: string;
  imageUrl: string;
  imageAlt: string;
  stats: readonly CurvedStatItem[];
}

export const CURVED_DEFAULT_IMAGE = "/assets/images/cliffside-glass-pavilion.webp";

const DEFAULT_HEADING: CurvedHeadingLines = {
  line1: "Crafting Architectural",
  line2: "Spaces Through",
  line3: "Precision and Clarity",
};

const DEFAULT_STATS: readonly CurvedStatItem[] = [
  { value: "25+", label: "Years Crafting Spaces" },
  { value: "140+", label: "Bespoke Landmarks" },
  { value: "4", label: "Design Studios" },
];

export function resolveCurvedCopy(c: HeroConfig): CurvedResolvedCopy {
  const isDefault = c.heroTitle === HERO_DEFAULT_CONFIG.heroTitle;
  const imageUrl = c.imageUrl === HERO_DEFAULT_CONFIG.imageUrl ? CURVED_DEFAULT_IMAGE : c.imageUrl;
  const description = c.visionBody === HERO_DEFAULT_CONFIG.visionBody
    ? "Since 2001, we have shaped quiet residential retreats and civic landmarks with enduring materials and natural light."
    : c.visionBody;
  if (isDefault) {
    return {
      sectionLabel: `${DEFAULT_HEADING.line1} ${DEFAULT_HEADING.line2} ${DEFAULT_HEADING.line3}`,
      heading: DEFAULT_HEADING, description, ctaText: "Explore Our Spaces",
      imageUrl, imageAlt: "Architectural glass pavilion overlooking sunlit ridge", stats: DEFAULT_STATS,
    };
  }
  const words = c.heroTitle.trim().split(/\s+/).filter(Boolean);
  const n = Math.max(1, Math.ceil(words.length / 3));
  const heading = { line1: words.slice(0, n).join(" "), line2: words.slice(n, n * 2).join(" "), line3: words.slice(n * 2).join(" ") };
  return { sectionLabel: c.srSummary || c.heroTitle, heading, description, ctaText: "Explore Our Spaces", imageUrl, imageAlt: c.heroTitle, stats: DEFAULT_STATS };
}
