// Single responsibility: Exact YashPipe Light + sleek Dark Navy palette for Product Range.
import type { CSSProperties } from "react";
import type { SurfaceVariant, ThemePreset } from "@/types";

export function resolveProductRangeThemeVars(theme: ThemePreset, surface?: SurfaceVariant): CSSProperties {
  const key = !surface || surface === "inherit" ? theme.defaultSurface : surface;
  const isDark = key === "dark" || (theme.id === "midnight-dark" && key !== "light");

  return {
    "--pr-bg": isDark ? "#091428" : "#FFFFFF",
    "--pr-fg": isDark ? "#F1F5F9" : "#011D46",
    "--pr-muted": isDark ? "#94A3B8" : "#5E676D",
    "--pr-card-bg": isDark ? "#0F1E38" : "#FFFFFF",
    "--pr-media-bg": isDark ? "#162A4A" : "#FAFCFF",
    "--pr-border": isDark ? "#1E3A5F" : "#DADDE2",
    "--pr-border-hover": isDark ? "rgba(56, 189, 248, 0.55)" : "rgba(0, 74, 173, 0.4)",
    "--pr-nav-bg": isDark ? "#F1F5F9" : "#011D46",
    "--pr-nav-fg": isDark ? "#091428" : "#FFFFFF",
    "--pr-nav-disabled-bg": isDark ? "#0F1E38" : "#FFFFFF",
    "--pr-nav-disabled-fg": isDark ? "#F1F5F9" : "#011D46",
    "--pr-ring": isDark ? "#38BDF8" : "#004AAD",
  } as CSSProperties;
}
