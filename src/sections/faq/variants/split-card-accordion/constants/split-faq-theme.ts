// Single responsibility: Theme-adaptive CSS variables for SplitCardAccordionFaq.
import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolveSplitFaqThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  resolvedTokens: SurfaceTokens,
): CSSProperties {
  const isDark = surface === "dark" || (surface === "inherit" && theme.defaultSurface === "dark");
  return {
    "--sf-bg": isDark ? resolvedTokens.bg : "#fafcff",
    "--sf-card-bg": isDark ? resolvedTokens.cardBg : "#ffffff",
    "--sf-heading": isDark ? resolvedTokens.fg : "#011d46",
    "--sf-body": isDark ? resolvedTokens.mutedFg : "#5e676d",
    "--sf-border": isDark ? resolvedTokens.border : "#dadde2",
    "--sf-line": isDark ? resolvedTokens.border : "#011d46",
    "--sf-primary": isDark ? "#3b82f6" : "#004aad",
  } as CSSProperties;
}
