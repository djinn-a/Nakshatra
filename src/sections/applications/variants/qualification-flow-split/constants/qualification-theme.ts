// Single responsibility: Theme-adaptive CSS variables for Qualification Flow Split.
import type { CSSProperties } from "react";
import type { SurfaceTokens, ThemePreset } from "@/types";

export function resolveQualificationThemeVars(
  theme: ThemePreset,
  tokens: SurfaceTokens,
): CSSProperties {
  return {
    "--qf-bg": tokens.bg,
    "--qf-panel": `color-mix(in srgb, ${tokens.accentBg} 9%, ${tokens.bg})`,
    "--qf-card": tokens.bg,
    "--qf-callout-blue": `color-mix(in srgb, ${tokens.accentBg} 16%, ${tokens.bg})`,
    "--qf-badge-bg": `color-mix(in srgb, ${tokens.accentBg} 12%, ${tokens.bg})`,
    "--qf-fg": tokens.fg,
    "--qf-muted": tokens.mutedFg,
    "--qf-accent": tokens.accentBg,
    "--qf-accent-fg": tokens.accentFg,
    "--qf-border": `color-mix(in srgb, ${tokens.accentBg} 18%, ${tokens.border})`,
    "--qf-font-display": theme.fontDisplay,
    "--qf-font-body": theme.fontBody,
  } as CSSProperties;
}
