// Single responsibility: Light & Dark theme CSS variables for Solutions Split Hero.
import type { CSSProperties } from "react";
import type { SurfaceVariant, ThemePreset } from "@/types";

export function resolveSolutionsHeroThemeVars(
  theme: ThemePreset,
  surface?: SurfaceVariant,
): CSSProperties {
  const key = !surface || surface === "inherit" ? theme.defaultSurface : surface;
  const isDark = key === "dark" || (theme.id === "midnight-dark" && key !== "light");

  return {
    "--sh-bg": isDark ? "#050811" : "#FFFFFF",
    "--sh-ink": isDark ? "#F8FAFC" : "#000000",
    "--sh-muted": isDark ? "#A1A1AA" : "#555555",
    "--sh-primary": "#2251FF",
    "--sh-primary-hover": "#1A42E0",
    "--sh-btn-fg": "#FFFFFF",
    "--sh-img-shadow": isDark
      ? "0 25px 50px -12px rgba(0, 0, 0, 0.65)"
      : "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
  } as CSSProperties;
}
