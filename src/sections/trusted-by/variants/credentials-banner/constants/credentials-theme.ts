// Single responsibility: Theme-adaptive CSS custom properties for Credentials Banner.
import type { CSSProperties } from "react";
import type { SurfaceTokens, ThemePreset } from "@/types";

export function resolveCredentialsThemeVars(
  theme: ThemePreset,
  tokens: SurfaceTokens,
): CSSProperties {
  return {
    "--cb-bg": tokens.bg,
    "--cb-banner-bg": `color-mix(in srgb, ${tokens.accentBg} 11%, ${tokens.cardBg})`,
    "--cb-badge-bg": `color-mix(in srgb, ${tokens.cardBg} 86%, transparent)`,
    "--cb-fg": tokens.fg,
    "--cb-muted": tokens.mutedFg,
    "--cb-accent": tokens.accentBg,
    "--cb-border": tokens.border,
    "--cb-font-display": `var(--font-mulish), ${theme.fontDisplay}`,
    "--cb-font-body": `var(--font-mulish), ${theme.fontBody}`,
  } as CSSProperties;
}
