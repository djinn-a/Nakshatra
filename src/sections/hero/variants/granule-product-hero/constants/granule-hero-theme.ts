// Single responsibility: Light/Dark theme CSS custom property mapper for GranuleProductHero.
import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolveGranuleHeroThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  t: SurfaceTokens,
): CSSProperties {
  const isDark = surface === "dark" || (surface === "inherit" && theme.defaultSurface === "dark");
  const accent = isDark ? t.accentBg : "#004aad";

  return {
    "--gh-bg": isDark ? t.bg : "#ffffff",
    "--gh-heading": isDark ? t.fg : "#011d46",
    "--gh-muted": isDark ? t.mutedFg : "#5e676d",
    "--gh-body-lg": isDark ? t.fg : "#000000",
    "--gh-sep": isDark ? t.mutedFg : "#000000",
    "--gh-accent": accent,
    "--gh-cta-bg": isDark
      ? `linear-gradient(0deg, rgba(0, 0, 0, 0.14), rgba(0, 0, 0, 0.14)), linear-gradient(0deg, ${accent}, ${accent})`
      : "linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), linear-gradient(0deg, #004aad, #004aad)",
    "--gh-cta-fg": "#ffffff",
    "--gh-stats-fallback": isDark ? t.cardBg : "#004aad",
    "--gh-stats-border": isDark ? t.border : "transparent",
  } as CSSProperties;
}
