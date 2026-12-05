// Single responsibility: Light & Dark CSS variables for Gradient Process Cards.
import type { CSSProperties } from "react";
import type { SurfaceVariant, ThemePreset } from "@/types";

export function resolveProcessThemeVars(
  theme: ThemePreset,
  surface?: SurfaceVariant,
): CSSProperties {
  const key = !surface || surface === "inherit" ? theme.defaultSurface : surface;
  const isDark = key === "dark" || (theme.id === "midnight-dark" && key !== "light");

  return {
    "--gpc-bg": isDark ? "#050811" : "#FFFFFF",
    "--gpc-ink": isDark ? "#F8FAFC" : "#000000",
    "--gpc-muted": isDark ? "#A1A1AA" : "#555555",
    "--gpc-primary": "#2251FF",
    "--gpc-badge-fg": "#FFFFFF",
    "--gpc-border": isDark ? "rgba(139, 189, 214, 0.2)" : "#DCE6F5",
    "--gpc-watermark": isDark ? "rgba(164, 183, 255, 0.22)" : "rgba(34, 81, 255, 0.16)",
    "--gpc-card-bg": isDark
      ? "linear-gradient(166.84deg, rgba(34, 81, 255, 0.22) 0%, rgba(14, 22, 43, 0.85) 55%, rgba(10, 17, 34, 0.95) 100%)"
      : "linear-gradient(166.84deg, rgba(164, 183, 255, 0.2) 0%, rgba(142, 163, 240, 0.2) 16.69%, rgba(20, 49, 153, 0) 100.03%)",
  } as CSSProperties;
}
