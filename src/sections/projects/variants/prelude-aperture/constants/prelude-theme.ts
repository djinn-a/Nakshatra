// Single responsibility: Resolves Light, Dark, and Accent CSS custom properties for projects:prelude-aperture.

import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolvePreludeThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  resolvedTokens: SurfaceTokens,
): CSSProperties {
  const isAccent = surface === "accent";
  const isDark = surface === "dark" || (surface !== "light" && theme.id === "midnight-dark");
  return {
    "--pa-bg": isAccent ? resolvedTokens.bg : isDark ? "#0d0e0b" : "#f5f2ea",
    "--pa-fg": isAccent ? "#ffffff" : isDark ? "#f5f2ea" : "#262522",
    "--pa-muted": isAccent ? "rgba(255,255,255,0.78)" : isDark ? "#a1a1aa" : "#57534e",
    "--pa-accent": isAccent ? "#f3dca6" : isDark ? "#e7c27a" : "#9a6b1f",
    "--pa-accent-line": isAccent ? "rgba(243,220,166,0.45)" : isDark ? "rgba(231,194,122,0.4)" : "rgba(154,107,31,0.4)",
    "--pa-card-bg": isAccent ? "rgba(15,15,20,0.45)" : isDark ? "rgba(24,24,27,0.86)" : "rgba(255,255,255,0.88)",
    "--pa-card-border": isAccent ? "rgba(255,255,255,0.18)" : isDark ? "rgba(255,255,255,0.12)" : "rgba(41,37,36,0.12)",
  } as CSSProperties;
}
