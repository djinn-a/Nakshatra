// Single responsibility: Theme-adaptive outer section background for ProductGetStartedCta.
import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolveGetStartedThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  resolvedTokens: SurfaceTokens,
): CSSProperties {
  const isDark = surface === "dark" || (surface === "inherit" && theme.defaultSurface === "dark");
  return {
    "--gs-bg": isDark ? resolvedTokens.bg : "#ffffff",
    "--gs-card-bg": isDark ? "#003580" : "#004aad",
  } as CSSProperties;
}
