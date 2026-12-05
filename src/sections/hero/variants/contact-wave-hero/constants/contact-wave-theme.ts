// Single responsibility: Light & Dark Navy theme tokens for Contact Wave Hero.
import type { CSSProperties } from "react";
import type { SurfaceVariant, ThemePreset } from "@/types";

export function resolveContactWaveThemeVars(
  theme: ThemePreset,
  surface?: SurfaceVariant,
): CSSProperties {
  const key = !surface || surface === "inherit" ? theme.defaultSurface : surface;
  const isDark = key === "dark" || (theme.id === "midnight-dark" && key !== "light");

  return {
    "--cwh-wave-fill": isDark ? "#091428" : "#FFFFFF",
    "--cwh-scrim": isDark ? "rgba(9, 20, 40, 0.38)" : "rgba(1, 29, 70, 0.08)",
    "--cwh-fg": "#FFFFFF",
  } as CSSProperties;
}

