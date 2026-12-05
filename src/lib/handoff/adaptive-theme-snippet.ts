import type { SurfaceVariant, ThemePresetId } from "@/types";
import { MIDNIGHT_DARK_PRESET, MINIMAL_LIGHT_PRESET, resolveSurfaceTokens } from "@/lib/theme";

export type HandoffThemeMode = "adaptive" | "dark" | "light";

export function resolveExportPresetId(pagePreset: ThemePresetId, mode: HandoffThemeMode): ThemePresetId {
  if (mode === "dark") return "midnight-dark";
  if (mode === "light") return "minimal-light";
  return pagePreset;
}

const SURFACES: SurfaceVariant[] = ["inherit", "light", "dark", "accent"];

function tokensFor(id: ThemePresetId) {
  return Object.fromEntries(SURFACES.map((s) => [s, resolveSurfaceTokens(id, s).tokens]));
}

export function buildAdaptiveThemeHookSnippet(defaultPresetId: ThemePresetId): string {
  const presets = JSON.stringify({ "minimal-light": MINIMAL_LIGHT_PRESET, "midnight-dark": MIDNIGHT_DARK_PRESET });
  const tokens = JSON.stringify({ "minimal-light": tokensFor("minimal-light"), "midnight-dark": tokensFor("midnight-dark") });
  const defDark = defaultPresetId === "midnight-dark" ? "true" : "false";
  return [
    '"use client";',
    'import { useEffect, useState } from "react";',
    'import type { SurfaceTokens, SurfaceVariant, ThemePreset, ThemePresetId } from "./section-types";',
    `const PRESETS: Record<ThemePresetId, ThemePreset> = ${presets};`,
    `const TOKENS: Record<ThemePresetId, Record<SurfaceVariant, SurfaceTokens>> = ${tokens};`,
    "function readIsDark(): boolean {",
    '  if (typeof window === "undefined") return ' + defDark + ";",
    '  const root = document.documentElement;',
    '  if (root.classList.contains("dark") || root.dataset.theme === "dark") return true;',
    '  if (root.classList.contains("light") || root.dataset.theme === "light") return false;',
    '  return window.matchMedia("(prefers-color-scheme: dark)").matches;',
    "}",
    "export function useAdaptiveTheme() {",
    `  const [isDark, setIsDark] = useState(${defDark});`,
    "  useEffect(() => {",
    "    const sync = () => setIsDark(readIsDark());",
    "    sync();",
    '    const mq = window.matchMedia("(prefers-color-scheme: dark)");',
    '    mq.addEventListener("change", sync);',
    '    const mo = new MutationObserver(sync);',
    '    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });',
    '    return () => { mq.removeEventListener("change", sync); mo.disconnect(); };',
    "  }, []);",
    '  const id: ThemePresetId = isDark ? "midnight-dark" : "minimal-light";',
    "  return { preset: PRESETS[id], surfaceTokens: TOKENS[id], isDark };",
    "}",
  ].join("\n");
}
