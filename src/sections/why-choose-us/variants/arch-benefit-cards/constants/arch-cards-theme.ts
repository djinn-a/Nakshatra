// Single responsibility: Theme-adaptive CSS custom properties for ArchBenefitCardsWhyChooseUs.
import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolveArchCardsThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  resolvedTokens: SurfaceTokens,
): CSSProperties {
  const isDark = surface === "dark" || (surface === "inherit" && theme.defaultSurface === "dark");
  const accent = theme.surfaces.accent.accentBg;
  const darkBase = theme.surfaces.dark.bg;

  return {
    "--abc-bg": isDark ? resolvedTokens.bg : "#ffffff",
    "--abc-surface": isDark ? resolvedTokens.cardBg : "#ffffff",
    "--abc-border": isDark ? resolvedTokens.border : "#dadde2",
    "--abc-heading": isDark ? resolvedTokens.fg : "#011d46",
    "--abc-body": isDark ? resolvedTokens.mutedFg : "#5e676d",
    "--abc-line": isDark ? resolvedTokens.border : "#011d46",
    "--abc-arch-bottom": isDark ? `color-mix(in srgb, ${accent} 65%, ${darkBase} 35%)` : "#011d46",
    "--abc-arch-top": `linear-gradient(0deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.2) 100%), linear-gradient(0deg, ${accent}, ${accent})`,
    "--abc-nav-bg": isDark ? resolvedTokens.fg : "#011d46",
    "--abc-nav-fg": isDark ? resolvedTokens.bg : "#ffffff",
  } as CSSProperties;
}
