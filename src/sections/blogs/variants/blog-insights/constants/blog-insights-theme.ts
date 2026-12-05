// Single responsibility: Light/Dark theme CSS custom property mapper for BlogInsights.
import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolveBlogInsightsThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  t: SurfaceTokens,
): CSSProperties {
  const isDark = surface === "dark" || (surface === "inherit" && theme.defaultSurface === "dark");
  const accent = isDark ? t.accentBg : "#004aad";

  return {
    "--bi-bg": isDark ? t.bg : "#fafcff",
    "--bi-surface": isDark ? t.cardBg : "#ffffff",
    "--bi-primary-txt": isDark ? t.fg : "#011d46",
    "--bi-title-txt": isDark ? t.fg : "#000000",
    "--bi-secondary-txt": isDark ? t.mutedFg : "#5e676d",
    "--bi-stroke": isDark ? t.border : "#dadde2",
    "--bi-tab-border": isDark ? t.border : "#e8f1ff",
    "--bi-tab-hover-border": isDark ? accent : "rgba(0, 74, 173, 0.4)",
    "--bi-tab-active-bg": isDark
      ? `linear-gradient(0deg, rgba(0, 0, 0, 0.14), rgba(0, 0, 0, 0.14)), linear-gradient(0deg, ${accent}, ${accent})`
      : "linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), linear-gradient(0deg, #004aad, #004aad)",
    "--bi-tab-active-fg": "#ffffff",
    "--bi-cta-bg": isDark ? "transparent" : "#ffffff",
    "--bi-cta-hover-bg": isDark ? "rgba(255, 255, 255, 0.08)" : "#e8f1ff",
    "--bi-cta-border": isDark ? t.border : "#011d46",
    "--bi-nav-bg": isDark ? t.fg : "#011d46",
    "--bi-nav-fg": isDark ? t.bg : "#ffffff",
    "--bi-nav-disabled-bg": isDark ? t.cardBg : "#ffffff",
    "--bi-nav-disabled-fg": isDark ? t.mutedFg : "#011d46",
  } as CSSProperties;
}
