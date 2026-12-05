// Single responsibility: Light & Dark theme tokens for Split Contact Hero.
import type { CSSProperties } from "react";
import type { SurfaceVariant, ThemePreset } from "@/types";

export function resolveSplitContactHeroThemeVars(
  theme: ThemePreset,
  surface?: SurfaceVariant,
): CSSProperties {
  const key = !surface || surface === "inherit" ? theme.defaultSurface : surface;
  const isDark = key === "dark" || (theme.id === "midnight-dark" && key !== "light");

  return {
    "--sch-bg": isDark ? "#0a1122" : "#ffffff",
    "--sch-primary": isDark ? "#60a5fa" : "#2251ff",
    "--sch-ink": isDark ? "#f8fafc" : "#000000",
    "--sch-muted": isDark ? "#94a3b8" : "#555555",
    "--sch-img-shadow": isDark
      ? "0 20px 35px -8px rgba(0, 0, 0, 0.55)"
      : "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
  } as CSSProperties;
}
