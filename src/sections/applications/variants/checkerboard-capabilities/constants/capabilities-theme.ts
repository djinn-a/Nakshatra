// Single responsibility: Light & Dark CSS variables for Checkerboard Capabilities.
import type { CSSProperties } from "react";
import type { SurfaceVariant, ThemePreset } from "@/types";

export function resolveCapabilitiesThemeVars(
  theme: ThemePreset,
  surface?: SurfaceVariant,
): CSSProperties {
  const key = !surface || surface === "inherit" ? theme.defaultSurface : surface;
  const isDark = key === "dark" || (theme.id === "midnight-dark" && key !== "light");

  return {
    "--cap-surface": isDark ? "#050811" : "#FFFFFF",
    "--cap-ink": isDark ? "#F8FAFC" : "#000000",
    "--cap-primary": "#2251FF",
    "--cap-dark": isDark ? "#131C35" : "#0A1122",
    "--cap-fg": "#FFFFFF",
  } as CSSProperties;
}
