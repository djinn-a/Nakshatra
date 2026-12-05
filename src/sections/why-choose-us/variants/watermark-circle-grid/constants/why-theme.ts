// Single responsibility: Theme-adaptive CSS custom properties for Watermark Circle Grid.
import type { CSSProperties } from "react";
import type { SurfaceTokens, ThemePreset } from "@/types";

export function resolveWatermarkThemeVars(
  theme: ThemePreset,
  tokens: SurfaceTokens,
): CSSProperties {
  return {
    "--wcg-band-bg": `color-mix(in srgb, ${tokens.accentBg} 10%, ${tokens.bg})`,
    "--wcg-card-bg": tokens.cardBg,
    "--wcg-fg": tokens.fg,
    "--wcg-muted": tokens.mutedFg,
    "--wcg-accent": tokens.accentBg,
    "--wcg-border": tokens.border,
    "--wcg-badge-bg": `color-mix(in srgb, ${tokens.accentBg} 12%, transparent)`,
    "--wcg-font-display": `var(--font-mulish), ${theme.fontDisplay}`,
    "--wcg-font-body": `var(--font-mulish), ${theme.fontBody}`,
  } as CSSProperties;
}
