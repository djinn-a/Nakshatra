// Single responsibility: Resolves Light, Dark, and Accent CSS custom properties for lifestyle:sticky-editorial.

import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolveLifestyleThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  resolvedTokens: SurfaceTokens,
): CSSProperties {
  const isAccent = surface === "accent";
  const isDark = surface === "dark" || (surface !== "light" && theme.id === "midnight-dark");

  return {
    "--le-bg": isAccent ? resolvedTokens.bg : isDark ? "#0d0e0b" : "#f4f1e9",
    "--le-gold": isAccent ? "#f3dca6" : isDark ? "#dfac62" : "#ce9850",
    "--le-heading": isAccent ? "#ffffff" : isDark ? "#f5f2ea" : "#24251f",
    "--le-intro": isAccent ? "rgba(255,255,255,0.78)" : isDark ? "#a1a1aa" : "#666666",
    "--le-item-title": isAccent ? "#f3dca6" : isDark ? "#86c5a2" : "#1d4734",
    "--le-item-body": isAccent ? "rgba(255,255,255,0.88)" : isDark ? "#d4d4d8" : "#24251f",
    "--le-num": isAccent ? "rgba(255,255,255,0.6)" : isDark ? "rgba(161,161,170,0.6)" : "rgba(139,138,124,0.6)",
    "--le-divider": isAccent ? "rgba(255,255,255,0.2)" : isDark ? "rgba(255,255,255,0.14)" : "rgba(43,42,36,0.2)",
    "--le-row-hover": isAccent ? "rgba(255,255,255,0.06)" : isDark ? "rgba(255,255,255,0.035)" : "rgba(29,71,52,0.035)",
  } as CSSProperties;
}
