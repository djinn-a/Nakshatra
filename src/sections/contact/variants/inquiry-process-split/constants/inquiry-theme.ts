// Single responsibility: Light & Dark theme CSS variables for Inquiry & Process Split.
import type { CSSProperties } from "react";
import type { SurfaceVariant, ThemePreset } from "@/types";

export function resolveInquiryThemeVars(
  theme: ThemePreset,
  surface?: SurfaceVariant,
): CSSProperties {
  const key = !surface || surface === "inherit" ? theme.defaultSurface : surface;
  const isDark = key === "dark" || (theme.id === "midnight-dark" && key !== "light");

  return {
    "--ips-bg": isDark ? "#0a1122" : "#ffffff",
    "--ips-surface": isDark ? "#0f172a" : "#ffffff",
    "--ips-card-bg": isDark ? "#111b33" : "#ffffff",
    "--ips-primary": isDark ? "#4f7cff" : "#2251ff",
    "--ips-primary-hover": isDark ? "#3b68f5" : "#1a42e0",
    "--ips-primary-pale": isDark ? "rgba(79, 124, 255, 0.16)" : "#eef4ff",
    "--ips-primary-muted": isDark ? "rgba(147, 197, 253, 0.35)" : "#c9ddf5",
    "--ips-ink": isDark ? "#f8fafc" : "#000000",
    "--ips-heading": isDark ? "#f1f5f9" : "#111827",
    "--ips-label": isDark ? "#e2e8f0" : "#1f2937",
    "--ips-body": isDark ? "#cbd5e1" : "#374151",
    "--ips-muted": isDark ? "#94a3b8" : "#555555",
    "--ips-subtle": isDark ? "#94a3b8" : "#4b5563",
    "--ips-border": isDark ? "rgba(148, 163, 184, 0.24)" : "#e5e7eb",
    "--ips-card-border": isDark ? "rgba(148, 163, 184, 0.22)" : "#dce6f5",
    "--ips-error": "#ef4444",
    "--ips-grad-soft": isDark
      ? "linear-gradient(166.84deg, rgba(59, 130, 246, 0.2) 0%, rgba(37, 99, 235, 0.12) 24%, rgba(15, 23, 42, 0.72) 100%)"
      : "linear-gradient(166.84deg, rgba(164, 183, 255, 0.2) 0%, rgba(142, 163, 240, 0.2) 16.69%, rgba(20, 49, 153, 0) 100.03%)",
    "--ips-grad-modal": isDark
      ? "linear-gradient(145deg, #0f172a 0%, #172542 100%)"
      : "linear-gradient(145deg, #f4f6fb 0%, #ffffff 100%)",
    "--ips-modal-border": isDark ? "rgba(148, 163, 184, 0.28)" : "#ffffff",
    "--ips-pill-bg": isDark ? "rgba(15, 23, 42, 0.85)" : "#ffffff",
    "--ips-pill-sel-bg": isDark ? "rgba(79, 124, 255, 0.22)" : "#eff6ff",
    "--ips-process-shadow": isDark ? "0 8px 28px rgba(0, 0, 0, 0.35)" : "0 4px 24px rgba(0, 0, 0, 0.02)",
    "--ips-modal-shadow": isDark ? "0 16px 40px rgba(0, 0, 0, 0.6)" : "0 8px 30px rgba(0, 0, 0, 0.12)",
  } as CSSProperties;
}
