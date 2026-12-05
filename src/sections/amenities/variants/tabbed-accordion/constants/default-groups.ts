// Single responsibility: Default tab groups, header copy, and Studio token CSS variable mapper.

import type { CSSProperties } from "react";
import type { TabbedAmenityGroup } from "../types";
import { ARRIVAL_GROUP } from "./arrival-group";
import { PAVILION_GROUP } from "./pavilion-group";
import { WELLNESS_GROUP } from "./wellness-group";

interface TokenInput {
  bg: string;
  fg: string;
  mutedFg: string;
  cardBg: string;
  border: string;
  accentBg: string;
  accentFg: string;
}

export const TABBED_HEADER_DEFAULTS = {
  eyebrowDesktop: "SIGNATURE AMENITIES",
  eyebrowMobile: "AMENITIES",
  heading: "From Sanctuary Pools to Forest Trails, Every Detail Runs Deeper",
  description:
    "Explore curated spaces across wellness, arrival grounds, and architectural pavilions — engineered for effortless everyday living.",
} as const;

export const TABBED_AMENITY_GROUPS: readonly TabbedAmenityGroup[] = [
  WELLNESS_GROUP,
  ARRIVAL_GROUP,
  PAVILION_GROUP,
];

export function buildTabbedThemeVars(tokens: TokenInput, desktopClipId: string, mobileClipId: string): CSSProperties {
  return {
    "--ta-bg": tokens.bg,
    "--ta-fg": tokens.fg,
    "--ta-muted": tokens.mutedFg,
    "--ta-surface": tokens.cardBg,
    "--ta-border": tokens.border,
    "--ta-accent": tokens.accentBg,
    "--ta-accent-fg": tokens.accentFg,
    "--ta-clip-desktop": `url(#${desktopClipId})`,
    "--ta-clip-mobile": `url(#${mobileClipId})`,
  } as CSSProperties;
}
