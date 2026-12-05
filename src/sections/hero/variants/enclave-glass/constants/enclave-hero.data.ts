// Single responsibility: Enclave Glass Hero defaults and dynamic title seam splitter.
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../../schema";

export interface EnclaveResolvedCopy {
  sectionLabel: string;
  imageUrl: string;
  imageAlt: string;
  line1Left: string;
  line1Right: string;
  line2Right: string;
  fullHeading: string;
  mobileLine1: string;
  mobileLine2: string;
  subtitle: string;
  transitionText: string;
}

export const ENCLAVE_DEFAULT_IMAGE = "/assets/images/golden-coastal-horizon.webp";

export function resolveEnclaveCopy(c: HeroConfig): EnclaveResolvedCopy {
  const isDefault = c.heroTitle === HERO_DEFAULT_CONFIG.heroTitle;
  const imageUrl = c.imageUrl === HERO_DEFAULT_CONFIG.imageUrl ? ENCLAVE_DEFAULT_IMAGE : c.imageUrl;
  const subtitle = c.visionBody === HERO_DEFAULT_CONFIG.visionBody
    ? "Where golden mountain mornings hold an unhurried place for your tomorrow."
    : c.visionBody;
  if (isDefault) {
    return {
      sectionLabel: "Enclave Glass Hero", imageUrl, imageAlt: "Golden-hour ocean waves rolling onto a sunlit tropical beach at sunset",
      line1Left: "Build Yo", line1Right: "ur", line2Right: "Tomorrow",
      fullHeading: "Build Your Tomorrow", mobileLine1: "Build Your", mobileLine2: "Tomorrow",
      subtitle, transitionText: "A more meaningful way to live",
    };
  }
  const words = c.heroTitle.trim().split(/\s+/).filter(Boolean);
  const line2Right = words.length > 1 ? words[words.length - 1] : "";
  const firstLine = words.length > 1 ? words.slice(0, -1).join(" ") : c.heroTitle.trim();
  const cut = Math.max(1, Math.ceil(firstLine.length * 0.78));
  return {
    sectionLabel: c.srSummary || c.heroTitle, imageUrl, imageAlt: c.heroTitle,
    line1Left: firstLine.slice(0, cut), line1Right: firstLine.slice(cut), line2Right,
    fullHeading: c.heroTitle, mobileLine1: firstLine, mobileLine2: line2Right,
    subtitle, transitionText: c.visionHeading,
  };
}
