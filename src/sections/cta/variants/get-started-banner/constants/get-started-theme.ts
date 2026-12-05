// Single responsibility: Exact YashPipe brand palette + Dark Mode outer canvas resolver for CTA.
import type { CSSProperties } from "react";
import type { SurfaceVariant, ThemePreset } from "@/types";

export function resolveGetStartedThemeVars(theme: ThemePreset, surface?: SurfaceVariant): CSSProperties {
  const key = !surface || surface === "inherit" ? theme.defaultSurface : surface;
  const isDark = key === "dark" || (theme.id === "midnight-dark" && key !== "light");

  return {
    "--gs-outer-bg": isDark ? "#091428" : "#FFFFFF",
    "--gs-banner-bg": "#004AAD",
    "--gs-banner-fg": "#FFFFFF",
    "--gs-glass-bg": "rgba(255, 255, 255, 0.95)",
    "--gs-glass-border": "rgba(255, 255, 255, 0.6)",
    "--gs-glass-fg": "#011D46",
    "--gs-glass-accent": "#004AAD",
    "--gs-cta-bg": "#FFFFFF",
    "--gs-cta-fg": "#004AAD",
    "--gs-droplet": "#003B8A",
  } as CSSProperties;
}
