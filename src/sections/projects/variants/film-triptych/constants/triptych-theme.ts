// Single responsibility: Resolves Light, Dark, and Accent theme CSS custom properties for Film Triptych.

import type { CSSProperties } from "react";
import type { SectionRendererProps, ThemePreset } from "@/types";
import { TRIPTYCH_TIMELINE as T } from "./triptych-timelines";

export function resolveTriptychThemeVars(
  theme: ThemePreset,
  surface: SectionRendererProps<unknown>["surface"],
  resolvedTokens: { readonly bg: string },
): CSSProperties {
  const isAccent = surface === "accent";
  const isDark = surface === "dark" || (surface !== "light" && theme.id === "midnight-dark");
  return {
    "--ft-len": T.len,
    "--ft-bg": isAccent ? resolvedTokens.bg : isDark ? "#09090b" : "#f5f2ea",
    "--ft-heading": isAccent ? "#ffffff" : isDark ? "#fafafa" : "#24251f",
    "--ft-body": isAccent ? "#e0e7ff" : isDark ? "#a1a1aa" : "#666666",
    "--ft-panel-ring": isAccent ? "rgba(255,255,255,0.24)" : isDark ? "rgba(216,164,76,0.24)" : "rgba(28,25,23,0.12)",
    "--ft-gold-grad": isAccent
      ? "linear-gradient(110deg, #fde68a 0%, #ffffff 32%, #f59e0b 55%, #fef3c7 75%, #fde68a 100%)"
      : isDark
        ? "linear-gradient(110deg, #c99235 0%, #fce7b2 28%, #e8bd70 48%, #fff3d1 66%, #c99235 100%)"
        : "linear-gradient(110deg, #8a5a14 0%, #e7c27a 28%, #b98128 46%, #f3dca6 62%, #a8741f 82%, #8a5a14 100%)",
  } as CSSProperties;
}
