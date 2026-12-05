// Single responsibility: Theme-adaptive CSS variables for Pipeline Stage Flow.
import type { CSSProperties } from "react";
import type { SurfaceTokens, ThemePreset } from "@/types";

export function resolvePipelineThemeVars(
  theme: ThemePreset,
  tokens: SurfaceTokens,
): CSSProperties {
  return {
    "--pf-bg": tokens.bg,
    "--pf-board": tokens.bg,
    "--pf-card": `color-mix(in srgb, ${tokens.accentBg} 7%, ${tokens.bg})`,
    "--pf-fg": tokens.fg,
    "--pf-muted": tokens.mutedFg,
    "--pf-accent": tokens.accentBg,
    "--pf-border": `color-mix(in srgb, ${tokens.accentBg} 20%, ${tokens.border})`,
    "--pf-dot-muted": `color-mix(in srgb, ${tokens.fg} 22%, ${tokens.bg})`,
    "--pf-glow-1": `color-mix(in srgb, ${tokens.accentBg} 20%, transparent)`,
    "--pf-glow-2": `color-mix(in srgb, ${tokens.accentBg} 18%, transparent)`,
    "--pf-font-display": theme.fontDisplay,
    "--pf-font-body": theme.fontBody,
  } as CSSProperties;
}
