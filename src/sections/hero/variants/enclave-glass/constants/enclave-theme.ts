// Single responsibility: Light/Dark theme CSS variable resolver for Enclave Glass Hero.
import type { CSSProperties } from "react";
import type { SurfaceVariant, ThemePreset } from "@/types";

export function resolveEnclaveThemeVars(theme: ThemePreset, surface?: SurfaceVariant): CSSProperties {
  const isDark = surface === "dark" || (surface !== "light" && theme.id === "midnight-dark");
  return {
    "--eh-bg": isDark ? "#0d0e0b" : "#14150f",
    "--eh-scrim": isDark ? "rgba(0, 0, 0, 0.36)" : "rgba(18, 19, 14, 0.28)",
    "--eh-dome": isDark ? "#111210" : "#f5f5f4",
    "--eh-transition": isDark ? "#e7e5e4" : "#292524",
    "--eh-mobile-heading": isDark ? "#f5f5f4" : "#24251f",
    "--eh-mobile-scrim": isDark
      ? "linear-gradient(180deg, rgba(14,15,12,0.58) 0%, rgba(16,18,14,0.42) 52%, rgba(9,10,8,0.74) 100%)"
      : "linear-gradient(180deg, rgba(255,255,255,0.34) 0%, rgba(52,49,43,0.24) 55%, rgba(24,30,22,0.52) 100%)",
  } as CSSProperties;
}
