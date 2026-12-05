// Single responsibility: Light/Dark theme CSS custom property mapper for GranuleGridProducts.
import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolveGranuleGridThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  t: SurfaceTokens,
): CSSProperties {
  const isDark = surface === "dark" || (surface === "inherit" && theme.defaultSurface === "dark");

  return {
    "--gg-bg": isDark ? t.bg : "#ffffff",
    "--gg-card-bg": isDark ? t.cardBg : "#ffffff",
    "--gg-img-bg": isDark ? t.bg : "#fafcff",
    "--gg-fg": isDark ? t.fg : "#011d46",
    "--gg-muted": isDark ? t.mutedFg : "#5e676d",
    "--gg-accent": isDark ? t.accentBg : "#004aad",
    "--gg-border": isDark ? t.border : "transparent",
    "--gg-line": isDark ? t.border : "#011d46",
    "--gg-nav-bg": isDark ? t.fg : "#011d46",
    "--gg-nav-fg": isDark ? t.bg : "#ffffff",
    "--gg-card-shadow-sm": isDark ? "0 4px 16px rgba(0, 0, 0, 0.45)" : "0px 2.63px 9.06px 0px rgba(0, 0, 0, 0.12)",
    "--gg-card-shadow-lg": isDark ? "0 6px 22px rgba(0, 0, 0, 0.5)" : "0px 4px 13.8px 0px rgba(0, 0, 0, 0.12)",
    "--gg-card-shadow-hover": isDark ? "0 14px 32px rgba(0, 0, 0, 0.65)" : "0 12px 28px -6px rgba(0, 0, 0, 0.15)",
    "--gg-img-shadow-sm": isDark ? "0 -2px 8px rgba(0, 0, 0, 0.35)" : "0px -2.63px 2.63px 0px rgba(0, 0, 0, 0.12)",
    "--gg-img-shadow-lg": isDark ? "0 -4px 12px rgba(0, 0, 0, 0.4)" : "0px -4px 4px 0px rgba(0, 0, 0, 0.12)",
  } as CSSProperties;
}
