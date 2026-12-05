// Single responsibility: Theme-adaptive CSS variables for Collage Split Hero.
import type { CSSProperties } from "react";
import type { SurfaceTokens, ThemePreset } from "@/types";

export function resolveCollageHeroThemeVars(
  theme: ThemePreset,
  tokens: SurfaceTokens,
): CSSProperties {
  return {
    "--ch-bg": tokens.bg,
    "--ch-fg": tokens.fg,
    "--ch-muted": tokens.mutedFg,
    "--ch-accent": tokens.accentBg,
    "--ch-accent-fg": tokens.accentFg,
    "--ch-border": tokens.border,
    "--ch-font-display": theme.fontDisplay,
    "--ch-font-body": theme.fontBody,
  } as CSSProperties;
}
