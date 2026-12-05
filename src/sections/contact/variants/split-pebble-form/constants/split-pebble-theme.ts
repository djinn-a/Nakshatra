// Single responsibility: Light & Dark Navy theme tokens for Split Pebble Contact.
import type { CSSProperties } from "react";
import type { SurfaceVariant, ThemePreset } from "@/types";

export function isSplitPebbleDark(theme: ThemePreset, surface?: SurfaceVariant): boolean {
  const key = !surface || surface === "inherit" ? theme.defaultSurface : surface;
  return key === "dark" || (theme.id === "midnight-dark" && key !== "light");
}

export function resolveSplitPebbleThemeVars(
  theme: ThemePreset,
  surface?: SurfaceVariant,
): CSSProperties {
  const isDark = isSplitPebbleDark(theme, surface);

  return {
    "--sp-bg": isDark ? "#091428" : "#FFFFFF",
    "--sp-heading": isDark ? "#F8FAFC" : "#000000",
    "--sp-border": isDark ? "#1E3A5F" : "#DADDE2",
    "--sp-input-bg": isDark ? "#0A162B" : "#FFFFFF",
    "--sp-input-fg": isDark ? "#F1F5F9" : "#000000",
    "--sp-placeholder": isDark ? "#94A3B8" : "#5E676D",
    "--sp-primary": isDark ? "#38BDF8" : "#004AAD",
    "--sp-pebble-fg": isDark ? "#F1F5F9" : "#011D46",
    "--sp-pebble-accent": isDark ? "#38BDF8" : "#004AAD",
    "--sp-captcha-bg": isDark ? "rgba(15, 30, 56, 0.9)" : "rgba(248, 250, 252, 0.8)",
    "--sp-captcha-border": isDark ? "#334155" : "#CBD5E1",
    "--sp-captcha-fg": isDark ? "#E2E8F0" : "#1E293B",
    "--sp-toast-bg": isDark ? "rgba(16, 185, 129, 0.14)" : "#F0FDF4",
    "--sp-toast-border": isDark ? "rgba(52, 211, 153, 0.4)" : "#BBF7D0",
    "--sp-toast-fg": isDark ? "#6EE7B7" : "#15803D",
  } as CSSProperties;
}
