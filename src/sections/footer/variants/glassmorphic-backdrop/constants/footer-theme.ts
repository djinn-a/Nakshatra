import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolveFooterThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  resolvedTokens: SurfaceTokens,
): CSSProperties {
  const isLight = surface === "light" || (surface === "inherit" && theme.id === "minimal-light");
  return {
    "--ft-glass-bg": isLight ? "rgba(255, 255, 255, 0.64)" : "rgba(12, 17, 29, 0.52)",
    "--ft-glass-border": isLight ? "rgba(255, 255, 255, 0.58)" : "rgba(255, 255, 255, 0.24)",
    "--ft-glass-shadow": isLight ? "0 20px 50px rgba(15, 23, 42, 0.16)" : "0 20px 50px rgba(0, 0, 0, 0.34)",
    "--ft-fg": isLight ? resolvedTokens.fg : "#FFFFFF",
    "--ft-muted": isLight ? resolvedTokens.mutedFg : "rgba(255, 255, 255, 0.84)",
    "--ft-divider": isLight ? "rgba(15, 23, 42, 0.22)" : "rgba(255, 255, 255, 0.32)",
    "--ft-dashed": isLight ? "rgba(15, 23, 42, 0.36)" : "rgba(250, 252, 255, 0.75)",
    "--ft-social-bg": isLight ? "rgba(15, 23, 42, 0.08)" : "#FFFFFF",
    "--ft-social-fg": isLight ? resolvedTokens.fg : "#0F172A",
    "--ft-input-bg": isLight ? "rgba(255, 255, 255, 0.96)" : "rgba(255, 255, 255, 0.94)",
    "--ft-input-fg": "#0F172A",
    "--ft-input-border": isLight ? "rgba(15, 23, 42, 0.14)" : "transparent",
    "--ft-accent": resolvedTokens.accentBg,
    "--ft-accent-fg": resolvedTokens.accentFg,
    "--ft-status-ok": isLight ? "#047857" : "#7CD1FF",
    "--ft-status-err": isLight ? "#B91C1C" : "#FCA5A5",
  } as CSSProperties;
}
