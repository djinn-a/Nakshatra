// Single responsibility: Light/Dark theme CSS custom property mapper for BlogHero.
import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolveBlogHeroThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  t: SurfaceTokens,
): CSSProperties {
  const isDark = surface === "dark" || (surface === "inherit" && theme.defaultSurface === "dark");
  const accent = isDark ? t.accentBg : "#004aad";

  return {
    "--bh-bg": isDark ? t.bg : "#fafcff",
    "--bh-hero-fg": "#ffffff",
    "--bh-scrim": isDark ? "rgba(0, 0, 0, 0.52)" : "rgba(0, 0, 0, 0.4)",
    "--bh-input-bg": isDark ? t.cardBg : "#ffffff",
    "--bh-input-fg": isDark ? t.fg : "#011d46",
    "--bh-input-placeholder": isDark ? t.mutedFg : "#5e676d",
    "--bh-input-border": isDark ? t.border : "transparent",
    "--bh-input-shadow": isDark
      ? "0 6px 20px rgba(0, 0, 0, 0.4)"
      : "2px 2px 4px 0px rgba(0, 0, 0, 0.08), -2px -2px 4px 0px rgba(0, 0, 0, 0.08)",
    "--bh-btn-bg": isDark
      ? `linear-gradient(0deg, rgba(0, 0, 0, 0.14), rgba(0, 0, 0, 0.14)), linear-gradient(0deg, ${accent}, ${accent})`
      : "linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), linear-gradient(0deg, #004aad, #004aad)",
    "--bh-btn-fg": "#ffffff",
  } as CSSProperties;
}
