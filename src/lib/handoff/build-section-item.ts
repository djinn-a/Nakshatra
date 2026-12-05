import type {
  HandoffThemeSummary,
  Page,
  PageSectionInstance,
  SectionHandoffItem,
} from "@/types";
import type { SectionRegistry } from "@/lib/registry";
import { resolveSurfaceTokens } from "@/lib/theme";
import { getSectionSource } from "@/sections/section-sources";

export function buildThemeSummary(page: Page): HandoffThemeSummary {
  const { preset, tokens } = resolveSurfaceTokens(page.themePresetId, "inherit");
  return {
    presetId: preset.id, name: preset.name, radius: preset.radius,
    fontDisplay: preset.fontDisplay, fontBody: preset.fontBody, defaultTokens: tokens,
  };
}

export function buildSectionItem(
  page: Page,
  section: PageSectionInstance,
  registry: SectionRegistry,
): SectionHandoffItem {
  const def = registry.get(section.sectionTypeId);
  const { preset, tokens } = resolveSurfaceTokens(page.themePresetId, section.surface);
  const spec = def
    ? def.resolveSpec({
        variantId: section.variantId, config: section.config,
        theme: preset, surface: section.surface, resolvedTokens: tokens,
      })
    : null;
  return {
    instanceId: section.instanceId, sectionTypeId: section.sectionTypeId,
    variantId: section.variantId, order: section.order, surface: section.surface,
    resolvedTokens: tokens,
    sourceCode: getSectionSource(section.sectionTypeId, section.variantId),
    spec, config: section.config,
  };
}
