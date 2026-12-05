// Single responsibility: Theme-adaptive CSS variables for SplitNumberedGridApplications.
import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolveApplicationsThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  resolvedTokens: SurfaceTokens,
): CSSProperties {
  const isDark = surface === "dark" || (surface === "inherit" && theme.defaultSurface === "dark");
  return {
    "--app-bg": isDark ? resolvedTokens.bg : "#ffffff",
    "--app-heading": isDark ? resolvedTokens.fg : "#011d46",
    "--app-body": isDark ? resolvedTokens.mutedFg : "#5e676d",
    "--app-line": isDark ? resolvedTokens.border : "#011d46",
  } as CSSProperties;
}
