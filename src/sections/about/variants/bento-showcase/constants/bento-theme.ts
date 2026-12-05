// Single responsibility: Resolves Light, Dark, and Accent CSS custom properties for about:bento-showcase.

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
    "--ab-bg": isAccent ? resolvedTokens.bg : isDark ? "#0b1220" : "#ffffff",
    "--ab-heading": isAccent ? "#ffffff" : isDark ? "#f4f7fb" : "#011d46",
    "--ab-muted": isAccent ? "rgba(255,255,255,0.82)" : isDark ? "#9aa8bc" : "#5e676d",
    "--ab-surface": isAccent ? "rgba(255,255,255,0.08)" : isDark ? "#131d31" : "#fafcff",
    "--ab-card-bg": isAccent ? "rgba(255,255,255,0.10)" : isDark ? "#111a2d" : "#ffffff",
    "--ab-card-border": isAccent ? "rgba(255,255,255,0.22)" : isDark ? "rgba(255,255,255,0.14)" : "#dadde2",
    "--ab-icon-bg": isAccent ? "rgba(255,255,255,0.16)" : isDark ? "rgba(59,130,246,0.18)" : "#e8f1ff",
    "--ab-accent": isAccent ? "#ffffff" : isDark ? "#60a5fa" : "#004aad",
  } as CSSProperties;
}
