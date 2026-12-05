// Single responsibility: Light/Dark theme CSS custom property mapper for GranuleWhyUs.
import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolveGranuleWhyThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  t: SurfaceTokens,
): CSSProperties {
  const isDark = surface === "dark" || (surface === "inherit" && theme.defaultSurface === "dark");

  return {
    "--gwu-bg": isDark ? t.bg : "#ffffff",
    "--gwu-heading": isDark ? t.fg : "#011d46",
    "--gwu-body": isDark ? t.mutedFg : "#5e676d",
    "--gwu-numeral": isDark ? t.fg : "#5e676d",
    "--gwu-line": isDark ? t.border : "#011d46",
    "--gwu-shadow-core": isDark ? "#64748b" : "#9ca3af",
    "--gwu-shadow-edge": isDark ? "#0f172a" : "#5e676d",
    "--gwu-nav-bg": isDark ? t.fg : "#011d46",
    "--gwu-nav-fg": isDark ? t.bg : "#ffffff",
  } as CSSProperties;
}
