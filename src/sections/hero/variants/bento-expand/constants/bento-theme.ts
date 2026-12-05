// Single responsibility: Resolves Light, Dark, and Accent CSS custom properties for hero:bento-expand.

import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolveBentoThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  resolvedTokens: SurfaceTokens,
): CSSProperties {
  const isAccent = surface === "accent";
  const isDark = surface === "dark" || (surface !== "light" && theme.id === "midnight-dark");
  return {
    "--be-bg": isAccent ? resolvedTokens.bg : isDark ? "#0d0e0b" : "#f5f2ea",
    "--be-heading": isAccent ? "#ffffff" : isDark ? "#f5f2ea" : "#24251f",
    "--be-body": isAccent ? "rgba(255,255,255,0.82)" : isDark ? "#a1a1aa" : "#666666",
    "--be-results-bg": isAccent ? "#182017" : isDark ? "#161e15" : "#20291f",
    "--be-results-fg": isDark ? "#f5f2ea" : "#ffffff",
    "--be-results-muted": isDark ? "rgba(245,242,234,0.8)" : "rgba(255,255,255,0.88)",
    "--be-divider": isAccent ? "rgba(255,255,255,0.4)" : isDark ? "rgba(214,211,209,0.35)" : "rgba(214,211,209,0.65)",
  } as CSSProperties;
}
