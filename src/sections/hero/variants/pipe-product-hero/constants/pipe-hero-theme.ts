// Single responsibility: Theme-adaptive CSS variable map for PipeProductHero (Light & Dark).
import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolvePipeHeroThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  resolvedTokens: SurfaceTokens,
): CSSProperties {
  const isDark = surface === "dark" || (surface === "inherit" && theme.defaultSurface === "dark");
  return {
    "--ph-bg": isDark ? resolvedTokens.bg : "#ffffff",
    "--ph-heading": isDark ? resolvedTokens.fg : "#011d46",
    "--ph-body": isDark ? resolvedTokens.mutedFg : "#1a1a1a",
    "--ph-primary": isDark ? "#3b82f6" : "#004aad",
    "--ph-crumb": isDark ? resolvedTokens.mutedFg : "#000000",
    "--ph-crumb-active": isDark ? "#7cd1ff" : "#004aad",
    "--ph-bubble-from": isDark ? "#0f274d" : "#011d46",
    "--ph-bubble-to": isDark ? "#1d4ed8" : "#004aad",
    "--ph-avatar-ring": isDark ? "#0d1628" : "#ffffff",
  } as CSSProperties;
}
