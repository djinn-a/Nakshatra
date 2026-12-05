// Single responsibility: Resolves Light & Dark theme-adaptive CSS custom properties for Aperture Contact.

import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolveContactThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  resolvedTokens: SurfaceTokens,
): CSSProperties {
  const isDark = surface === "dark" || (surface === "inherit" && theme.id === "midnight-dark");
  const maskBg = resolvedTokens.bg || (isDark ? "#0b0f17" : "#f5f2ea");
  return {
    "--vc-bg": maskBg,
    "--vc-card-bg": isDark
      ? "linear-gradient(155deg, rgba(16, 22, 32, 0.62) 0%, rgba(16, 22, 32, 0.38) 100%)"
      : "linear-gradient(155deg, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0.14) 100%)",
    "--vc-card-border": isDark ? "rgba(255, 255, 255, 0.16)" : "rgba(255, 255, 255, 0.28)",
    "--vc-scrim": isDark ? "rgba(0, 0, 0, 0.36)" : "rgba(0, 0, 0, 0.22)",
  } as CSSProperties;
}
