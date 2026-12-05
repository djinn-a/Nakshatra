// Single responsibility: Theme-adaptive CSS variables for AngledBenefitCardsWhyChooseUs.
import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolveAngledCardsThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  resolvedTokens: SurfaceTokens,
): CSSProperties {
  const isDark = surface === "dark" || (surface === "inherit" && theme.defaultSurface === "dark");
  return {
    "--ac-bg": isDark ? resolvedTokens.bg : "#ffffff",
    "--ac-card-bg": isDark ? resolvedTokens.cardBg : "#ffffff",
    "--ac-card-border": isDark ? resolvedTokens.border : "#e8f1ff",
    "--ac-navy": isDark ? "#1e3a8a" : "#011d46",
    "--ac-navy-text": isDark ? "#93c5fd" : "#011d46",
    "--ac-primary": isDark ? "#2563eb" : "#004aad",
    "--ac-primary-text": isDark ? "#60a5fa" : "#004aad",
    "--ac-heading": isDark ? resolvedTokens.fg : "#011d46",
    "--ac-body": isDark ? resolvedTokens.mutedFg : "#5e676d",
    "--ac-line": isDark ? resolvedTokens.border : "#011d46",
  } as CSSProperties;
}
