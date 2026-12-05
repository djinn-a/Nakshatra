// Single responsibility: Theme-adaptive CSS variables for Coded Capability Grid.
import type { CSSProperties } from "react";
import type { SurfaceTokens, ThemePreset } from "@/types";

export function resolveCodedGridThemeVars(
  theme: ThemePreset,
  tokens: SurfaceTokens,
): CSSProperties {
  return {
    "--ccg-bg": tokens.bg,
    "--ccg-surface": tokens.cardBg,
    "--ccg-fg": tokens.fg,
    "--ccg-muted": tokens.mutedFg,
    "--ccg-border": tokens.border,
    "--ccg-accent": tokens.accentBg,
    "--ccg-hover-bg": `color-mix(in srgb, ${tokens.accentBg} 10%, ${tokens.bg})`,
    "--ccg-font-display": `var(--font-mulish), ${theme.fontDisplay}`,
    "--ccg-font-body": `var(--font-mulish), ${theme.fontBody}`,
  } as CSSProperties;
}
