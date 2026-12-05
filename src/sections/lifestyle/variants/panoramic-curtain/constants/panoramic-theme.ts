// Single responsibility: Resolves Light, Dark, and Accent CSS custom properties for lifestyle:panoramic-curtain.

import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolvePanoramicThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  resolvedTokens: SurfaceTokens,
): CSSProperties {
  const isAccent = surface === "accent";
  const isDark = surface === "dark" || (surface !== "light" && theme.id === "midnight-dark");
  const darkLike = isDark || isAccent;

  return {
    "--pc-bg": isAccent ? resolvedTokens.bg : isDark ? "#1B221A" : "#F5F2EA",
    "--pc-border": darkLike ? "rgba(222, 215, 202, 0.18)" : "#DED7CA",
    "--pc-heading": darkLike ? "#F5F2EA" : "#24251F",
    "--pc-sub": darkLike ? "#C7C1B5" : "#666666",
    "--pc-title": darkLike ? "#8FC1A9" : "#1D4734",
    "--pc-body": darkLike ? "#E8E3D9" : "#24251F",
    "--pc-scrim": darkLike ? "rgba(0, 0, 0, 0.32)" : "rgba(0, 0, 0, 0.20)",
  } as CSSProperties;
}
