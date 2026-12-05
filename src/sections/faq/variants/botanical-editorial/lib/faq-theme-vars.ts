// Single responsibility: Computes Light, Dark, and Accent CSS custom properties for Botanical Editorial FAQ.

import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolveFaqThemeVars(theme: ThemePreset, surface: SurfaceVariant, resolvedTokens: SurfaceTokens): CSSProperties {
  const isAccent = surface === "accent";
  const isDark = surface === "dark" || (surface !== "light" && theme.id === "midnight-dark");
  if (isAccent) {
    return {
      "--faq-bg": resolvedTokens.bg, "--faq-heading": "#ffffff", "--faq-body": "#e0e7ff",
      "--faq-card-bg": "rgba(255, 255, 255, 0.08)", "--faq-card-hover-bg": "rgba(255, 255, 255, 0.14)",
      "--faq-card-open-bg": "rgba(255, 255, 255, 0.18)", "--faq-card-outline": "rgba(255, 255, 255, 0.2)",
      "--faq-card-hover-outline": "rgba(243, 198, 119, 0.45)", "--faq-card-open-outline": "rgba(243, 198, 119, 0.65)",
      "--faq-question": "#ffffff", "--faq-question-open": "#f3c677", "--faq-answer": "#e0e7ff",
      "--faq-badge-bg": "rgba(255, 255, 255, 0.12)", "--faq-badge-hover-bg": "rgba(255, 255, 255, 0.18)",
      "--faq-badge-text": "#ffffff", "--faq-badge-shadow": "0 4px 12px rgba(0, 0, 0, 0.25)",
      "--faq-leaf": "#f3c677", "--faq-shadow-hover": "0 14px 30px -16px rgba(0, 0, 0, 0.35)",
      "--faq-shadow-open": "0 22px 48px -16px rgba(0, 0, 0, 0.45)",
    } as CSSProperties;
  }
  if (isDark) {
    return {
      "--faq-bg": "#09090b", "--faq-heading": "#fafafa", "--faq-body": "#a1a1aa",
      "--faq-card-bg": "rgba(24, 24, 27, 0.72)", "--faq-card-hover-bg": "rgba(39, 39, 42, 0.72)",
      "--faq-card-open-bg": "#18181b", "--faq-card-outline": "rgba(63, 63, 70, 0.65)",
      "--faq-card-hover-outline": "rgba(243, 198, 119, 0.36)", "--faq-card-open-outline": "rgba(243, 198, 119, 0.45)",
      "--faq-question": "#f4f4f5", "--faq-question-open": "#f3c677", "--faq-answer": "#a1a1aa",
      "--faq-badge-bg": "rgba(255, 255, 255, 0.06)", "--faq-badge-hover-bg": "rgba(255, 255, 255, 0.11)",
      "--faq-badge-text": "#f3c677", "--faq-badge-shadow": "0 4px 12px rgba(0, 0, 0, 0.4)",
      "--faq-leaf": "#f3c677", "--faq-shadow-hover": "0 14px 30px -16px rgba(0, 0, 0, 0.55)",
      "--faq-shadow-open": "0 22px 48px -16px rgba(0, 0, 0, 0.65)",
    } as CSSProperties;
  }
  return {
    "--faq-bg": "#f5f2ea", "--faq-heading": "#292524", "--faq-body": "#57534e",
    "--faq-card-bg": "rgba(255, 255, 255, 0.34)", "--faq-card-hover-bg": "rgba(255, 255, 255, 0.68)",
    "--faq-card-open-bg": "#ffffff", "--faq-card-outline": "rgba(168, 162, 158, 0.45)",
    "--faq-card-hover-outline": "rgba(20, 83, 45, 0.32)", "--faq-card-open-outline": "rgba(20, 83, 45, 0.24)",
    "--faq-question": "#292524", "--faq-question-open": "#14532d", "--faq-answer": "#57534e",
    "--faq-badge-bg": "rgba(26, 26, 26, 0.05)", "--faq-badge-hover-bg": "rgba(26, 26, 26, 0.08)",
    "--faq-badge-text": "#24251f", "--faq-badge-shadow": "0 4px 4px 0 rgba(0, 0, 0, 0.25)",
    "--faq-leaf": "#1d4734", "--faq-shadow-hover": "0 14px 30px -16px rgba(20, 33, 23, 0.08)",
    "--faq-shadow-open": "0 22px 48px -16px rgba(20, 40, 26, 0.1), 0 4px 12px -2px rgba(20, 40, 26, 0.04)",
  } as CSSProperties;
}
