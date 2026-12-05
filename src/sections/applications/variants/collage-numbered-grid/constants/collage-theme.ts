// Single responsibility: Theme-adaptive CSS custom properties for CollageNumberedGridApplications.
import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolveCollageThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  resolvedTokens: SurfaceTokens,
): CSSProperties {
  const isDark = surface === "dark" || (surface === "inherit" && theme.defaultSurface === "dark");
  const accent = theme.surfaces.accent.accentBg;

  return {
    "--cng-bg": isDark ? resolvedTokens.bg : "#ffffff",
    "--cng-heading": isDark ? resolvedTokens.fg : "#011d46",
    "--cng-body": isDark ? resolvedTokens.mutedFg : "#5e676d",
    "--cng-line": isDark ? resolvedTokens.border : "#011d46",
    "--cng-trust-fill": isDark ? `color-mix(in srgb, ${resolvedTokens.cardBg} 85%, ${accent} 15%)` : "#e8f1ff",
    "--cng-trust-stroke": isDark ? resolvedTokens.border : "#dadde2",
    "--cng-trust-count": isDark ? resolvedTokens.fg : "#000000",
    "--cng-avatar-ring": isDark ? resolvedTokens.bg : "#ffffff",
    "--cng-avatar-bg": accent,
  } as CSSProperties;
}
