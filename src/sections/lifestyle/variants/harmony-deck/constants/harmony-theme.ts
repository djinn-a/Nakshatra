// Single responsibility: Resolves Light, Dark, and Accent CSS custom properties for lifestyle:harmony-deck.

import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolveHarmonyThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  resolvedTokens: SurfaceTokens,
): CSSProperties {
  const isAccent = surface === "accent";
  const isDark = surface === "dark" || (surface !== "light" && theme.id === "midnight-dark");

  return {
    "--hd-bg": isAccent ? resolvedTokens.bg : isDark ? "#0d0e0b" : "#f5f2ea",
    "--hd-card-bg": isAccent ? "rgba(255,255,255,0.08)" : isDark ? "#171914" : "#faf8f3",
    "--hd-title": isAccent ? "#ffffff" : isDark ? "#f5f2ea" : "#24251f",
    "--hd-subtitle": isAccent ? "rgba(255,255,255,0.8)" : isDark ? "#a1a1aa" : "#666666",
    "--hd-copy": isAccent ? "rgba(255,255,255,0.78)" : isDark ? "#b4b4bc" : "#666666",
    "--hd-border": isAccent ? "rgba(255,255,255,0.18)" : isDark ? "rgba(255,255,255,0.12)" : "rgba(36,37,31,0.12)",
    "--hd-shadow": isDark || isAccent ? "0 -4px 16px rgba(0,0,0,0.32), 0 8px 22px rgba(0,0,0,0.36)" : "0 -4px 14px rgba(0,0,0,0.05), 0 6px 16px rgba(0,0,0,0.05)",
  } as CSSProperties;
}
