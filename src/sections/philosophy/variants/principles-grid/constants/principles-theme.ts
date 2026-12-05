// Single responsibility: Light & Dark theme CSS variables for Principles Grid.
import type { CSSProperties } from "react";
import type { SurfaceVariant, ThemePreset } from "@/types";

export function resolvePrinciplesThemeVars(
  theme: ThemePreset,
  surface?: SurfaceVariant,
): CSSProperties {
  const key = !surface || surface === "inherit" ? theme.defaultSurface : surface;
  const isDark = key === "dark" || (theme.id === "midnight-dark" && key !== "light");

  return {
    "--pg-bg": isDark ? "#0A1122" : "#FFFFFF",
    "--pg-ink": isDark ? "#FFFFFF" : "#000000",
    "--pg-ink-muted": isDark ? "#A1A1AA" : "#555555",
    "--pg-primary": isDark ? "#4D7BFF" : "#2251FF",
    "--pg-border": isDark ? "rgba(255, 255, 255, 0.12)" : "#E5E7EB",
    "--pg-watermark": isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(85, 85, 85, 0.1)",
  } as CSSProperties;
}
