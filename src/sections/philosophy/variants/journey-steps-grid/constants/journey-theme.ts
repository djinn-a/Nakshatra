// Single responsibility: Theme-adaptive CSS variables for Journey Steps Grid.
import type { CSSProperties } from "react";
import type { SurfaceTokens, ThemePreset } from "@/types";

export function resolveJourneyThemeVars(
  theme: ThemePreset,
  tokens: SurfaceTokens,
): CSSProperties {
  return {
    "--js-bg": tokens.bg,
    "--js-band": `color-mix(in srgb, ${tokens.accentBg} 9%, ${tokens.bg})`,
    "--js-card": tokens.bg,
    "--js-badge-bg": `color-mix(in srgb, ${tokens.accentBg} 11%, ${tokens.bg})`,
    "--js-fg": tokens.fg,
    "--js-muted": tokens.mutedFg,
    "--js-accent": tokens.accentBg,
    "--js-border": `color-mix(in srgb, ${tokens.accentBg} 18%, ${tokens.border})`,
    "--js-font-display": theme.fontDisplay,
    "--js-font-body": theme.fontBody,
  } as CSSProperties;
}
