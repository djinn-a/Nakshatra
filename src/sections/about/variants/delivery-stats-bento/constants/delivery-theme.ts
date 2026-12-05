// Single responsibility: Light & Dark CSS variables for Delivery Stats Bento.
import type { CSSProperties } from "react";
import type { SurfaceVariant, ThemePreset } from "@/types";

export function resolveDeliveryThemeVars(
  theme: ThemePreset,
  surface?: SurfaceVariant,
): CSSProperties {
  const key = !surface || surface === "inherit" ? theme.defaultSurface : surface;
  const isDark = key === "dark" || (theme.id === "midnight-dark" && key !== "light");

  return {
    "--dsb-page-bg": isDark ? "#050811" : "#FFFFFF",
    "--dsb-card-bg": isDark ? "#0E162B" : "#EEF4FF",
    "--dsb-pill-bg": isDark ? "#131D36" : "#FFFFFF",
    "--dsb-pill-border": isDark ? "rgba(255, 255, 255, 0.1)" : "transparent",
    "--dsb-ink": isDark ? "#F8FAFC" : "#000000",
    "--dsb-muted": isDark ? "#A1A1AA" : "#555555",
    "--dsb-primary": "#2251FF",
    "--dsb-accent-orange": "#FE6E21",
    "--dsb-shadow": isDark ? "0 8px 30px rgba(0, 0, 0, 0.45)" : "0 8px 30px rgba(0, 0, 0, 0.12)",
  } as CSSProperties;
}
