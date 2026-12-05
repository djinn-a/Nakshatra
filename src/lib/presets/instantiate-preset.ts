import type { Page, PagePreset, PageSectionInstance, SectionCategory } from "@/types";
import { computeCompositionHash } from "@/lib/hash";

export type DefaultConfigResolver = (
  sectionTypeId: SectionCategory,
) => Record<string, unknown>;

export function instantiatePreset(
  preset: PagePreset,
  name: string,
  resolveDefaults: DefaultConfigResolver,
  idFactory: () => string = () => crypto.randomUUID(),
  ownerId = "local-dev-user",
): Page {
  const now = new Date().toISOString();
  const sections: PageSectionInstance[] = preset.items.map((item, idx) => ({
    instanceId: idFactory(),
    sectionTypeId: item.sectionTypeId,
    variantId: item.variantId,
    order: idx,
    surface: item.surface ?? "inherit",
    config: {
      ...resolveDefaults(item.sectionTypeId),
      ...(item.configOverrides ?? {}),
    },
    referenceUrl: null,
    referenceHash: null,
  }));

  return {
    id: idFactory(),
    ownerId,
    projectId: null,
    name: name.trim() || preset.name,
    description: preset.description,
    themePresetId: preset.themePresetId,
    viewportWidth: 1440,
    compositionHash: computeCompositionHash(preset.themePresetId, sections),
    version: 1,
    sections,
    fullPageReferenceUrl: null,
    fullPageReferenceHash: null,
    createdAt: now,
    updatedAt: now,
  };
}
