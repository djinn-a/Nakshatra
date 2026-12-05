// Single responsibility: Resolves Light, Dark, and Accent CSS custom properties for about:cards-reveal.

import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolveAboutThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  resolvedTokens: SurfaceTokens,
): CSSProperties {
  const isAccent = surface === "accent";
  const isDark = surface === "dark" || (surface !== "light" && theme.id === "midnight-dark");
  return {
    "--ar-bg": isAccent ? resolvedTokens.bg : isDark ? "#0d0e0b" : "#f5f2ea",
    "--ar-fg": isAccent ? "#ffffff" : isDark ? "#f5f2ea" : "#24251f",
    "--ar-muted": isAccent ? "rgba(255,255,255,0.48)" : isDark ? "#71717a" : "#78756c",
    "--ar-pill-bg": isAccent ? "rgba(255,255,255,0.14)" : isDark ? "#1a1c17" : "#ebe6d9",
    "--ar-pill-fg": isAccent ? "#ffffff" : isDark ? "#e7c27a" : "#24251f",
    "--ar-pill-border": isAccent ? "rgba(255,255,255,0.22)" : isDark ? "rgba(231,194,122,0.24)" : "rgba(36,37,31,0.1)",
    "--ar-leaf": isAccent ? "#f3dca6" : isDark ? "#e7c27a" : "#3a5a40",
    "--ar-card-bg": isAccent ? "rgba(255,255,255,0.08)" : isDark ? "#18181b" : "#e9e4d7",
  } as CSSProperties;
}
