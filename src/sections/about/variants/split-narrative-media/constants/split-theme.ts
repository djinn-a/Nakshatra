// Single responsibility: Theme-adaptive CSS variables for Split Narrative Media About.
import type { CSSProperties } from "react";
import type { SurfaceTokens, ThemePreset } from "@/types";

export function resolveSplitThemeVars(
  theme: ThemePreset,
  tokens: SurfaceTokens,
): CSSProperties {
  return {
    "--snm-bg": tokens.bg,
    "--snm-fg": tokens.fg,
    "--snm-muted": tokens.mutedFg,
    "--snm-accent": tokens.accentBg,
    "--snm-border": tokens.border,
    "--snm-font-display": `var(--font-mulish), ${theme.fontDisplay}`,
    "--snm-font-body": `var(--font-mulish), ${theme.fontBody}`,
  } as CSSProperties;
}
