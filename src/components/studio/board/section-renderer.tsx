"use client";
// Single responsibility: Renders a single PageSectionInstance via O(1) lazy variant chunk inside SectionFrame.

import { memo } from "react";
import type { PageSectionInstance, ThemePresetId } from "@/types";
import { resolveSurfaceTokens } from "@/lib/theme";
import { SectionFrame, sectionRegistry } from "@/sections";
import { LazySectionVariant } from "@/sections/lazy-section-variant";
import { hasSectionVariantLoader } from "@/sections/section-variant-loaders";

interface SectionRendererProps {
  section: PageSectionInstance;
  themePresetId: ThemePresetId;
}

export const SectionRenderer = memo(function SectionRenderer({ section, themePresetId }: SectionRendererProps) {
  const def = sectionRegistry.get(section.sectionTypeId);
  if (!def || !hasSectionVariantLoader(section.sectionTypeId, section.variantId)) {
    return (
      <div className="border border-dashed border-amber-500/40 bg-amber-500/10 p-8 text-center text-xs text-amber-200">
        Unregistered section: {section.sectionTypeId}
      </div>
    );
  }
  const { preset, tokens } = resolveSurfaceTokens(themePresetId, section.surface);
  const config = Object.keys(section.config).length > 0 ? section.config : (def.defaultConfig as Record<string, unknown>);

  return (
    <SectionFrame themePresetId={themePresetId} surface={section.surface}>
      <LazySectionVariant
        category={section.sectionTypeId}
        variantId={section.variantId}
        config={config}
        theme={preset}
        surface={section.surface}
        resolvedTokens={tokens}
      />
    </SectionFrame>
  );
});
