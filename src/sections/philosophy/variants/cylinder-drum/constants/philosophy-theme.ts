// Single responsibility: Resolves Light, Dark, and Accent CSS custom properties for philosophy:cylinder-drum.

import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolvePhilosophyThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  resolvedTokens: SurfaceTokens,
): CSSProperties {
  const isAccent = surface === "accent";
  const isDark = surface === "dark" || (surface !== "light" && theme.id === "midnight-dark");
  const darkLike = isDark || isAccent;
  return {
    "--ph-bg": isAccent ? resolvedTokens.bg : isDark ? "#0d110f" : "#F5F2EA",
    "--ph-fg": darkLike ? "#F5F2EA" : "#24251F",
    "--ph-fg-soft": darkLike ? "rgba(245,242,234,0.86)" : "rgba(36,37,31,0.9)",
    "--ph-brand": darkLike ? "#7EC8A3" : "#1D4734",
    "--ph-brand-muted": darkLike ? "rgba(126,200,163,0.72)" : "rgba(29,71,52,0.75)",
    "--ph-brand-faint": darkLike ? "rgba(126,200,163,0.16)" : "rgba(29,71,52,0.12)",
    "--ph-gold": darkLike ? "#E7C27A" : "#C59B27",
    "--ph-gold-soft": darkLike ? "#E7C27A" : "#8A6D28",
    "--ph-card-bg": darkLike
      ? "linear-gradient(135deg, rgba(22,30,26,0.88) 0%, rgba(16,22,19,0.76) 60%, rgba(28,38,32,0.82) 100%)"
      : "linear-gradient(135deg, rgba(237,232,220,0.65) 0%, rgba(245,242,234,0.35) 60%, rgba(255,252,245,0.45) 100%)",
    "--ph-card-shadow": darkLike
      ? "inset 0 1px 1px rgba(231,194,122,0.16), 0 12px 30px rgba(0,0,0,0.32)"
      : "inset 0 1px 2px rgba(29,71,52,0.06), inset 0 -1px 0 rgba(255,255,255,0.6)",
    "--ph-sunbeam": darkLike
      ? "radial-gradient(65% 55% at calc(28% + var(--phil-contain-p,0)*18%) calc(38% + var(--phil-contain-p,0)*14%), rgba(231,194,122,0.13) 0%, rgba(126,200,163,0.06) 48%, transparent 80%)"
      : "radial-gradient(65% 55% at calc(28% + var(--phil-contain-p,0)*18%) calc(38% + var(--phil-contain-p,0)*14%), rgba(229,189,108,0.16) 0%, rgba(29,71,52,0.04) 48%, transparent 80%), linear-gradient(118deg, rgba(255,250,235,0.45) 0%, rgba(231,194,122,0.11) 34%, rgba(245,242,234,0) 68%)",
    "--ph-specular": darkLike ? "rgba(231,194,122,0.12)" : "rgba(255,252,244,0.42)",
    "--ph-urban-fg": darkLike ? "#F5A393" : "#8C3B2B",
    "--ph-urban-bg": darkLike ? "rgba(245,163,147,0.12)" : "rgba(158,71,56,0.055)",
    "--ph-urban-border": darkLike ? "rgba(245,163,147,0.3)" : "rgba(158,71,56,0.2)",
    "--ph-img-blend": darkLike ? "normal" : "multiply",
    "--ph-img-plate": darkLike
      ? "radial-gradient(72% 72% at 50% 50%, rgba(245,242,234,0.92) 0%, rgba(237,232,220,0.78) 62%, rgba(13,17,15,0) 100%)"
      : "transparent",
  } as CSSProperties;
}
