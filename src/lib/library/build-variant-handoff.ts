// Single responsibility: Builds standalone single-variant JSX usage & H1-H5 AI Handoff Markdown without a saved Page.

import type { SectionHandoffItem, SurfaceVariant, ThemePresetId } from "@/types";
import { renderSectionMarkdown } from "@/lib/handoff/render-section-markdown";
import { resolveSurfaceTokens } from "@/lib/theme";
import { getSectionExportName } from "@/sections/section-source-meta";
import { getSectionSource } from "@/sections/section-sources";
import type { LibraryVariantItem } from "./catalog-types";

export interface VariantHandoffResult {
  readonly exportName: string;
  readonly usageJsx: string;
  readonly markdown: string;
  readonly item: SectionHandoffItem;
}

export function buildVariantHandoff(
  entry: LibraryVariantItem,
  themePresetId: ThemePresetId,
  surface: SurfaceVariant,
): VariantHandoffResult {
  const { preset, tokens } = resolveSurfaceTokens(themePresetId, surface);
  const config = entry.def.defaultConfig as Record<string, unknown>;
  const spec = entry.def.resolveSpec({
    variantId: entry.variantId, config, theme: preset, surface, resolvedTokens: tokens,
  });
  const item: SectionHandoffItem = {
    instanceId: `library-${entry.category}-${entry.variantId}`,
    sectionTypeId: entry.category, variantId: entry.variantId, order: 0, surface,
    resolvedTokens: tokens, sourceCode: getSectionSource(entry.category, entry.variantId), spec, config,
  };
  const exportName = getSectionExportName(entry.category, entry.variantId);
  const usageJsx = [
    `import { ${exportName} } from "./sections/${entry.category}/${entry.variantId}";`,
    `const THEME_PRESET = ${JSON.stringify(preset)};`,
    `const SURFACE_TOKENS = ${JSON.stringify(tokens)};`,
    "",
    `<${exportName}`,
    `  variantId="${entry.variantId}"`,
    `  surface="${surface}"`,
    `  theme={THEME_PRESET}`,
    `  resolvedTokens={SURFACE_TOKENS}`,
    `  config={${JSON.stringify(config, null, 2)}}`,
    `/>`,
  ].join("\n");
  const header = `# NakshatraStudio Section Handoff — ${entry.categoryName} / ${entry.label}\n\n- **Theme Preset:** \`${themePresetId}\` | **Surface:** \`${surface}\`\n`;
  return { exportName, usageJsx, markdown: `${header}\n${renderSectionMarkdown(item)}`, item };
}
