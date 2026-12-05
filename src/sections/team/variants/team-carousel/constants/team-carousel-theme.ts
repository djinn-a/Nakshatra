// Single responsibility: Light & Dark theme CSS variables for Team Carousel.
import type { CSSProperties } from "react";
import type { SurfaceVariant, ThemePreset } from "@/types";

export function resolveTeamThemeVars(
  theme: ThemePreset,
  surface?: SurfaceVariant,
): CSSProperties {
  const key = !surface || surface === "inherit" ? theme.defaultSurface : surface;
  const isDark = key === "dark" || (theme.id === "midnight-dark" && key !== "light");

  return {
    "--tc-bg": isDark ? "#0A1122" : "#FFFFFF",
    "--tc-ink": isDark ? "#FFFFFF" : "#000000",
    "--tc-ink-muted": isDark ? "#CBD5E1" : "#555555",
    "--tc-ink-subtle": isDark ? "#64748B" : "#A1A1AA",
    "--tc-primary": isDark ? "#608CFF" : "#2251FF",
    "--tc-border": isDark ? "rgba(255, 255, 255, 0.16)" : "#E5E7EB",
    "--tc-glass-bg": isDark ? "rgba(10, 17, 34, 0.76)" : "rgba(255, 255, 255, 0.7)",
    "--tc-glass-border": isDark ? "rgba(255, 255, 255, 0.16)" : "rgba(255, 255, 255, 0.4)",
  } as CSSProperties;
}
