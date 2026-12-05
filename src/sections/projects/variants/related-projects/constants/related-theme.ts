// Single responsibility: Resolves Light, Dark, and Accent CSS custom properties for Related Projects.

import type { CSSProperties } from "react";
import type { SectionRendererProps, ThemePreset } from "@/types";

export function resolveRelatedThemeVars(
  theme: ThemePreset,
  surface: SectionRendererProps<unknown>["surface"],
  resolvedTokens: { readonly bg: string; readonly accent?: string },
): CSSProperties {
  const isAccent = surface === "accent";
  const isDark = surface === "dark" || (surface !== "light" && theme.id === "midnight-dark");

  return {
    "--rp-bg": isAccent ? resolvedTokens.bg : isDark ? "#09090B" : "#F5F2EA",
    "--rp-heading": isAccent ? "#FFFFFF" : isDark ? "#FAFAFA" : "#24251F",
    "--rp-accent": isAccent ? "#FFFFFF" : isDark ? (resolvedTokens.accent || "#34D399") : "#1D4734",
    "--rp-accent-hover": isAccent ? "#E4E4E7" : isDark ? "#10B981" : "#163828",
    "--rp-cta-text": isAccent ? resolvedTokens.bg : isDark ? "#09090B" : "#F5F2EA",
    "--rp-counter": isAccent ? "#FFFFFF" : isDark ? "#D4D4D8" : "#24251F",
  } as CSSProperties;
}
