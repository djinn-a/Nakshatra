// Single responsibility: Theme-adaptive CSS custom properties for Specialist Advisory Split.
import type { CSSProperties } from "react";
import type { SurfaceTokens, ThemePreset } from "@/types";

export function resolveSpecialistThemeVars(
  theme: ThemePreset,
  tokens: SurfaceTokens,
): CSSProperties {
  return {
    "--sas-bg": tokens.bg,
    "--sas-card-bg": `color-mix(in srgb, ${tokens.accentBg} 10%, ${tokens.cardBg})`,
    "--sas-fg": tokens.fg,
    "--sas-muted": tokens.mutedFg,
    "--sas-accent": tokens.accentBg,
    "--sas-accent-fg": tokens.accentFg,
    "--sas-border": tokens.border,
    "--sas-font-display": `var(--font-mulish), ${theme.fontDisplay}`,
    "--sas-font-body": `var(--font-mulish), ${theme.fontBody}`,
  } as CSSProperties;
}
