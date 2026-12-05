// Single responsibility: Light & Dark Navy theme tokens for Standalone Contact Form.
import type { CSSProperties } from "react";
import type { SurfaceVariant, ThemePreset } from "@/types";

export function resolveStandaloneFormThemeVars(
  theme: ThemePreset,
  surface?: SurfaceVariant,
): CSSProperties {
  const key = !surface || surface === "inherit" ? theme.defaultSurface : surface;
  const isDark = key === "dark" || (theme.id === "midnight-dark" && key !== "light");

  return {
    "--sf-bg": isDark ? "#091428" : "#FFFFFF",
    "--sf-fade-via": isDark ? "rgba(9, 20, 40, 0.8)" : "rgba(255, 255, 255, 0.8)",
    "--sf-bg-opacity": isDark ? "0.22" : "1",
    "--sf-card-bg": isDark ? "#0F1E38" : "#FFFFFF",
    "--sf-border": isDark ? "#1E3A5F" : "#DADDE2",
    "--sf-heading": isDark ? "#F8FAFC" : "#000000",
    "--sf-input-bg": isDark ? "#0A162B" : "#FFFFFF",
    "--sf-input-fg": isDark ? "#F1F5F9" : "#000000",
    "--sf-placeholder": isDark ? "#94A3B8" : "#5E676D",
    "--sf-primary": isDark ? "#38BDF8" : "#004AAD",
    "--sf-captcha-bg": isDark ? "rgba(15, 30, 56, 0.9)" : "rgba(248, 250, 252, 0.8)",
    "--sf-captcha-border": isDark ? "#334155" : "#CBD5E1",
    "--sf-captcha-fg": isDark ? "#E2E8F0" : "#1E293B",
    "--sf-toast-bg": isDark ? "rgba(16, 185, 129, 0.14)" : "#F0FDF4",
    "--sf-toast-border": isDark ? "rgba(52, 211, 153, 0.4)" : "#BBF7D0",
    "--sf-toast-fg": isDark ? "#6EE7B7" : "#15803D",
  } as CSSProperties;
}

