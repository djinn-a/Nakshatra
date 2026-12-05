// Single responsibility: Theme-adaptive CSS custom properties for Connected Process Steps.
import type { CSSProperties } from "react";
import type { SurfaceTokens, ThemePreset } from "@/types";

export function resolveProcessThemeVars(
  theme: ThemePreset,
  tokens: SurfaceTokens,
): CSSProperties {
  return {
    "--cps-bg": tokens.bg,
    "--cps-fg": tokens.fg,
    "--cps-muted": tokens.mutedFg,
    "--cps-accent": tokens.accentBg,
    "--cps-badge-bg": `color-mix(in srgb, ${tokens.accentBg} 12%, ${tokens.bg})`,
    "--cps-line": `color-mix(in srgb, ${tokens.accentBg} 42%, transparent)`,
    "--cps-dot": `color-mix(in srgb, ${tokens.accentBg} 78%, transparent)`,
    "--cps-font-display": `var(--font-mulish), ${theme.fontDisplay}`,
    "--cps-font-body": `var(--font-mulish), ${theme.fontBody}`,
  } as CSSProperties;
}
