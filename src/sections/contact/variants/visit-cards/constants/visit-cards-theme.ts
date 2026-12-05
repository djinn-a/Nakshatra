// Single responsibility: Light & Dark Navy theme tokens for Visit & Direct Contact Cards.
import type { CSSProperties } from "react";
import type { SurfaceVariant, ThemePreset } from "@/types";

export function resolveVisitCardsThemeVars(
  theme: ThemePreset,
  surface?: SurfaceVariant,
): CSSProperties {
  const key = !surface || surface === "inherit" ? theme.defaultSurface : surface;
  const isDark = key === "dark" || (theme.id === "midnight-dark" && key !== "light");

  return {
    "--vc-bg": isDark ? "#091428" : "#FFFFFF",
    "--vc-heading": isDark ? "#F8FAFC" : "#000000",
    "--vc-card-bg": isDark ? "#0F1E38" : "#FAFCFF",
    "--vc-card-border": isDark ? "#1E3A5F" : "transparent",
    "--vc-title": isDark ? "#F1F5F9" : "#011D46",
    "--vc-body": isDark ? "#94A3B8" : "#5E676D",
    "--vc-primary": isDark ? "#38BDF8" : "#004AAD",
    "--vc-decor-opacity": isDark ? "0.22" : "0.8",
    "--vc-map-filter": isDark ? "brightness(0.92) contrast(1.06)" : "none",
  } as CSSProperties;
}

