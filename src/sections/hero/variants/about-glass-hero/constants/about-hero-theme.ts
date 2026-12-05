// Single responsibility: Light & Dark theme CSS variables for About Glass Hero.
import type { CSSProperties } from "react";
import type { SurfaceVariant, ThemePreset } from "@/types";

export function resolveAboutHeroThemeVars(
  theme: ThemePreset,
  surface?: SurfaceVariant,
): CSSProperties {
  const key = !surface || surface === "inherit" ? theme.defaultSurface : surface;
  const isDark = key === "dark" || (theme.id === "midnight-dark" && key !== "light");

  return {
    "--agh-page-bg": isDark ? "#0A1122" : "#FFFFFF",
    "--agh-scrim": isDark ? "rgba(5, 8, 17, 0.42)" : "rgba(0, 0, 0, 0.2)",
    "--agh-glass-mobile": isDark ? "rgba(10, 17, 34, 0.65)" : "rgba(255, 255, 255, 0.3)",
    "--agh-glass-desktop": isDark ? "rgba(10, 17, 34, 0.55)" : "rgba(255, 255, 255, 0.2)",
    "--agh-glass-border": isDark ? "rgba(255, 255, 255, 0.16)" : "rgba(255, 255, 255, 0.2)",
    "--agh-fg": "#FFFFFF",
    "--agh-fg-muted": "rgba(255, 255, 255, 0.9)",
    "--agh-primary": "#2251FF",
    "--agh-primary-hover": "#1A42E0",
  } as CSSProperties;
}
