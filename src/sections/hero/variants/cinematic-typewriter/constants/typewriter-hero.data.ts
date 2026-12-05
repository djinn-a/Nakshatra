// Single responsibility: Default phrases, timing constants, and HeroConfig resolver for Cinematic Typewriter Hero.
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../../schema";

export interface TypewriterPhrase {
  readonly line1: string;
  readonly line2: string;
}

export interface TypewriterResolvedData {
  readonly sectionLabel: string;
  readonly imageUrl: string;
  readonly imageAlt: string;
  readonly phrases: readonly TypewriterPhrase[];
}

export const TYPEWRITER_DEFAULT_IMAGE = "/assets/images/sunlit-forest-estate.webp";

export const TYPEWRITER_DEFAULT_PHRASES: readonly TypewriterPhrase[] = [
  { line1: "Escape to a Life in Harmony", line2: "with Nature" },
  { line1: "Thoughtfully Envisioned,", line2: "Inspired by Nature" },
  { line1: "Build Your Tomorrow", line2: "in Quiet Luxury" },
] as const;

export const TYPEWRITER_TIMING = {
  charSpeedMs: 50,
  shiftPauseMs: 320,
  holdMs: 4000,
  fadeMs: 400,
} as const;

export function resolveTypewriterHeroData(c: HeroConfig): TypewriterResolvedData {
  const imageUrl = c.imageUrl === HERO_DEFAULT_CONFIG.imageUrl ? TYPEWRITER_DEFAULT_IMAGE : c.imageUrl;
  const titleEdited = c.heroTitle.trim() !== HERO_DEFAULT_CONFIG.heroTitle;
  const headingEdited = c.visionHeading.trim() !== HERO_DEFAULT_CONFIG.visionHeading;
  const first: TypewriterPhrase = titleEdited || headingEdited
    ? { line1: c.heroTitle.trim() || TYPEWRITER_DEFAULT_PHRASES[0].line1, line2: c.visionHeading.trim() || TYPEWRITER_DEFAULT_PHRASES[0].line2 }
    : TYPEWRITER_DEFAULT_PHRASES[0];

  return {
    sectionLabel: c.srSummary || `${first.line1} ${first.line2}`,
    imageUrl,
    imageAlt: titleEdited ? c.heroTitle.trim() : "Sunlit architectural forest estate framed by golden-hour foliage",
    phrases: [first, ...TYPEWRITER_DEFAULT_PHRASES.slice(1)],
  };
}
