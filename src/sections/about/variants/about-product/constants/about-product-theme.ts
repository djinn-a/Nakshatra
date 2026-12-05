// Single responsibility: Theme-adaptive CSS variables for AboutProduct (Light & Dark).
import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolveAboutProductThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  resolvedTokens: SurfaceTokens,
): CSSProperties {
  const isDark = surface === "dark" || (surface === "inherit" && theme.defaultSurface === "dark");
  return {
    "--ap-bg": isDark ? resolvedTokens.bg : "#ffffff",
    "--ap-heading": isDark ? resolvedTokens.fg : "#011d46",
    "--ap-body": isDark ? resolvedTokens.mutedFg : "#5e676d",
    "--ap-line": isDark ? resolvedTokens.border : "#011d46",
  } as CSSProperties;
}
