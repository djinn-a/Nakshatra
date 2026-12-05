// Single responsibility: Light & Dark CSS custom properties for blog-article-toc.
import type { CSSProperties } from "react";
import type { SurfaceVariant, ThemePreset } from "@/types";

export function resolveBlogTocThemeVars(
  theme: ThemePreset,
  surface?: SurfaceVariant,
): CSSProperties {
  const key = !surface || surface === "inherit" ? theme.defaultSurface : surface;
  const isDark = key === "dark" || (theme.id === "midnight-dark" && key !== "light");

  return {
    "--bat-bg": isDark ? "#0a1122" : "#ffffff",
    "--bat-surface": isDark ? "#0f172a" : "#ffffff",
    "--bat-primary": isDark ? "#4f7cff" : "#2251ff",
    "--bat-primary-hover": isDark ? "#3b68f5" : "#1a42e0",
    "--bat-primary-pale": isDark ? "rgba(79, 124, 255, 0.16)" : "#eef4ff",
    "--bat-primary-badge": isDark ? "rgba(79, 124, 255, 0.2)" : "rgba(34, 81, 255, 0.1)",
    "--bat-primary-muted": isDark ? "rgba(147, 197, 253, 0.3)" : "rgba(201, 221, 245, 0.4)",
    "--bat-ink": isDark ? "#f8fafc" : "#000000",
    "--bat-ink-muted": isDark ? "#cbd5e1" : "#555555",
    "--bat-border-subtle": isDark ? "rgba(148, 163, 184, 0.24)" : "#e5e7eb",
    "--bat-border-card": isDark ? "rgba(148, 163, 184, 0.24)" : "#dce6f5",
    "--bat-success": "#00d95f",
    "--bat-error": isDark ? "#f87171" : "#ef4444",
    "--bat-grad-soft": isDark
      ? "linear-gradient(166.84deg, rgba(59, 130, 246, 0.22) 0%, rgba(37, 99, 235, 0.12) 22%, rgba(15, 23, 42, 0.72) 100%)"
      : "linear-gradient(166.84deg, rgba(164, 183, 255, 0.2) 0%, rgba(142, 163, 240, 0.2) 16.69%, rgba(20, 49, 153, 0) 100.03%)",
    "--bat-shadow-card": isDark
      ? "0 8px 30px rgba(0, 0, 0, 0.45)"
      : "0 8px 30px rgba(0, 0, 0, 0.12)",
    "--bat-shadow-help": isDark
      ? "0 1px 3px rgba(0, 0, 0, 0.35)"
      : "0 1px 2px rgba(0, 0, 0, 0.05)",
    "--bat-scrim": isDark ? "rgba(5, 8, 17, 0.42)" : "rgba(0, 0, 0, 0.3)",
    "--bat-scrim-hover": isDark ? "rgba(5, 8, 17, 0.54)" : "rgba(0, 0, 0, 0.4)",
  } as CSSProperties;
}
