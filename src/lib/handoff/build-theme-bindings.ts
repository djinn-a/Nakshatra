import type { Page, SectionHandoffItem, SurfaceVariant } from "@/types";
import { stripInternalTextMeta } from "@/lib/text-content";
import { resolveSurfaceTokens } from "@/lib/theme";
import { getSectionExportName } from "@/sections/section-source-meta";
import { resolveExportPresetId, type HandoffThemeMode } from "./adaptive-theme-snippet";

export function buildThemeBindings(page: Page, themeMode: HandoffThemeMode = "adaptive"): string[] {
  if (themeMode === "adaptive") {
    return ['import { useAdaptiveTheme } from "./lib/use-adaptive-theme";'];
  }
  const presetId = resolveExportPresetId(page.themePresetId, themeMode);
  const { preset } = resolveSurfaceTokens(presetId, "inherit");
  const surfaces: SurfaceVariant[] = ["inherit", "light", "dark", "accent"];
  const tokensMap = Object.fromEntries(surfaces.map((s) => [s, resolveSurfaceTokens(presetId, s).tokens]));
  return [
    'import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "./lib/section-types";',
    `const THEME_PRESET: ThemePreset = ${JSON.stringify(preset)};`,
    `const SURFACE_TOKENS: Record<SurfaceVariant, SurfaceTokens> = ${JSON.stringify(tokensMap)};`,
  ];
}

export function buildSectionJsxCall(s: SectionHandoffItem, slotAttr: string): string {
  const comp = getSectionExportName(s.sectionTypeId, s.variantId);
  const cfg = JSON.stringify(stripInternalTextMeta(s.config));
  return `      <div${slotAttr} data-surface="${s.surface}" style={{ background: "var(--ns-bg)", color: "var(--ns-fg)" }}>\n        <${comp} variantId="${s.variantId}" config={${cfg}} theme={THEME_PRESET} surface="${s.surface}" resolvedTokens={SURFACE_TOKENS["${s.surface}"]} />\n      </div>`;
}
