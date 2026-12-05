// Single responsibility: Resolves Light, Dark, and Accent CSS custom properties for philosophy:louver-pillars.

import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolveLouverThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  resolvedTokens: SurfaceTokens,
): CSSProperties {
  const isAccent = surface === "accent";
  const isDark = surface === "dark" || (surface !== "light" && theme.id === "midnight-dark");
  const bg = isAccent ? resolvedTokens.bg : isDark ? "#20291F" : "#F5F2EA";
  const fade = isAccent ? "transparent" : isDark ? "rgba(32,41,31,0)" : "rgba(245,242,234,0)";
  const darkLike = isDark || isAccent;

  return {
    "--lp-bg": bg,
    "--lp-fg": darkLike ? "#FFFFFF" : "#20291F",
    "--lp-fg-dim": darkLike ? "rgba(255,255,255,0.30)" : "rgba(32,41,31,0.28)",
    "--lp-brass": darkLike ? "#CA8522" : "#B6781E",
    "--lp-gold": darkLike ? "#F3C677" : "#CA8522",
    "--lp-border-soft": darkLike ? "rgba(202,133,34,0.30)" : "rgba(182,120,30,0.32)",
    "--lp-grad-top": `linear-gradient(180deg, ${fade} 44%, ${bg} 84%, ${bg} 100%)`,
    "--lp-grad-bottom": `linear-gradient(180deg, ${bg} 0%, ${bg} 10%, ${fade} 68%)`,
    "--lp-grad-left": `linear-gradient(90deg, ${bg} 0%, ${bg} 14%, ${fade} 64%)`,
    "--lp-grad-right": `linear-gradient(270deg, ${bg} 0%, ${bg} 14%, ${fade} 64%)`,
  } as CSSProperties;
}

