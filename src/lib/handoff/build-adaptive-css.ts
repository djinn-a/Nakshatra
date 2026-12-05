import type { SurfaceVariant, ThemePresetId } from "@/types";
import { surfaceToCssVars } from "@/lib/theme";
import type { HandoffThemeMode } from "./adaptive-theme-snippet";

const SURFACES: SurfaceVariant[] = ["inherit", "light", "dark", "accent"];

function varsBlock(presetId: ThemePresetId, surface: SurfaceVariant, indent = "  "): string {
  const vars = surfaceToCssVars(presetId, surface) as Record<string, string>;
  return Object.entries(vars).map(([k, v]) => `${indent}${k}: ${v};`).join("\n");
}

function singlePresetCss(presetId: ThemePresetId): string {
  return SURFACES.map((s) => {
    const sel = s === "inherit" ? ":root" : `[data-surface="${s}"]`;
    return `${sel} {\n${varsBlock(presetId, s)}\n}`;
  }).join("\n\n");
}

export function buildAdaptiveThemeCss(pagePreset: ThemePresetId, mode: HandoffThemeMode = "adaptive"): string {
  if (mode === "dark") return singlePresetCss("midnight-dark");
  if (mode === "light") return singlePresetCss("minimal-light");
  const lightBase = singlePresetCss("minimal-light");
  const darkVars = varsBlock("midnight-dark", "inherit", "    ");
  const darkClassVars = varsBlock("midnight-dark", "inherit");
  const lightClassVars = varsBlock("minimal-light", "inherit");
  return [
    lightBase,
    `@media (prefers-color-scheme: dark) {\n  :root {\n${darkVars}\n  }\n}`,
    `.dark, [data-theme="dark"] {\n${darkClassVars}\n}`,
    `.light, [data-theme="light"] {\n${lightClassVars}\n}`,
  ].join("\n\n");
}
