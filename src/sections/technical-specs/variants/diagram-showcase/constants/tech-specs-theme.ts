// Single responsibility: Theme-adaptive CSS variables for DiagramShowcaseTechnicalSpecs.
import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolveTechSpecsThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  resolvedTokens: SurfaceTokens,
): CSSProperties {
  const isDark = surface === "dark" || (surface === "inherit" && theme.defaultSurface === "dark");
  return {
    "--ts-bg": isDark ? resolvedTokens.bg : "#fafcff",
    "--ts-card-bg": isDark ? resolvedTokens.cardBg : "#ffffff",
    "--ts-heading": isDark ? resolvedTokens.fg : "#011d46",
    "--ts-body": isDark ? resolvedTokens.mutedFg : "#5e676d",
    "--ts-border": isDark ? resolvedTokens.border : "#dadde2",
    "--ts-line": isDark ? resolvedTokens.border : "#011d46",
  } as CSSProperties;
}
