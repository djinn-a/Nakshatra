// Single responsibility: Resolves Light, Dark, and Accent CSS custom properties for projects:ascent-film.

import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolveAscentThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  resolvedTokens: SurfaceTokens,
): CSSProperties {
  const isAccent = surface === "accent";
  const isDark = surface === "dark" || (surface !== "light" && theme.id === "midnight-dark");
  return {
    "--af-bg": isAccent ? resolvedTokens.bg : isDark ? "#0d0e0b" : "#f5f2ea",
    "--af-fg": isAccent ? "#ffffff" : isDark ? "#f5f2ea" : "#20291f",
    "--af-muted": isAccent ? "rgba(255,255,255,0.78)" : isDark ? "#a1a1aa" : "#666666",
    "--af-eyebrow": isAccent ? "#f3dca6" : isDark ? "#e7c27a" : "#14532d",
    "--af-card-bg": isAccent ? "rgba(255,255,255,0.1)" : isDark ? "rgba(255,255,255,0.06)" : "rgba(20,83,45,0.05)",
    "--af-card-border": isAccent ? "rgba(255,255,255,0.2)" : isDark ? "rgba(255,255,255,0.12)" : "rgba(20,83,45,0.12)",
    "--af-card-title": isAccent ? "#f3dca6" : isDark ? "#e7c27a" : "#14532d",
  } as CSSProperties;
}
