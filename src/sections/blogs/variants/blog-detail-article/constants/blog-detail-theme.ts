// Single responsibility: Light/Dark theme CSS custom property mapper for BlogDetailArticle.
import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolveBlogDetailThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  t: SurfaceTokens,
): CSSProperties {
  const isDark = surface === "dark" || (surface === "inherit" && theme.defaultSurface === "dark");
  const accent = isDark ? t.accentBg : "#004aad";

  return {
    "--bda-bg-mobile": isDark ? t.bg : "#fafcff",
    "--bda-bg-desktop": isDark ? t.bg : "#ffffff",
    "--bda-surface": isDark ? t.cardBg : "#ffffff",
    "--bda-input-bg": isDark ? t.bg : "#fafcff",
    "--bda-primary-txt": isDark ? t.fg : "#011d46",
    "--bda-secondary-txt": isDark ? t.mutedFg : "#5e676d",
    "--bda-separator": isDark ? t.mutedFg : "#000000",
    "--bda-accent": accent,
    "--bda-accent-fg": isDark ? t.accentFg : "#ffffff",
    "--bda-stroke": isDark ? t.border : "#dadde2",
    "--bda-card-shadow": isDark
      ? "0px 10px 24px -6px rgba(0, 0, 0, 0.45)"
      : "0px 4px 6px -4px rgba(59, 130, 246, 0.05), 0px 10px 15px -3px rgba(59, 130, 246, 0.05)",
    "--bda-captcha-bg": isDark ? t.bg : "#ffffff",
    "--bda-captcha-border": isDark ? t.border : "#cbd5e1",
    "--bda-captcha-txt": isDark ? t.fg : "#1e293b",
    "--bda-captcha-box-border": isDark ? t.mutedFg : "#94a3b8",
    "--bda-error-txt": isDark ? "#f87171" : "#dc2626",
  } as CSSProperties;
}
