// Single responsibility: Theme-adaptive CSS custom properties for Cyber Quote Hero.
import type { CSSProperties } from "react";
import type { SurfaceTokens, ThemePreset } from "@/types";

export function resolveCyberHeroThemeVars(
  theme: ThemePreset,
  tokens: SurfaceTokens,
): CSSProperties {
  return {
    "--cqh-bg": tokens.bg,
    "--cqh-surface": tokens.cardBg,
    "--cqh-fg": tokens.fg,
    "--cqh-muted": tokens.mutedFg,
    "--cqh-border": tokens.border,
    "--cqh-accent": tokens.accentBg,
    "--cqh-accent-fg": tokens.accentFg,
    "--cqh-font-display": `var(--font-mulish), ${theme.fontDisplay}`,
    "--cqh-font-body": `var(--font-mulish), ${theme.fontBody}`,
  } as CSSProperties;
}
