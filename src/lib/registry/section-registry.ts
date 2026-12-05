import type { PagePreset, SectionCategory, SectionDefinition } from "@/types";

export interface SectionRegistry {
  register<TConfig>(def: SectionDefinition<TConfig>): void;
  get(id: SectionCategory): SectionDefinition<unknown> | undefined;
  list(): SectionDefinition<unknown>[];
  hasVariant(id: SectionCategory, variantId: string): boolean;
  validatePreset(preset: PagePreset): string[];
}

/** Plug-in section registry: sections #9-#35 register without modifying core code. */
export function createSectionRegistry(): SectionRegistry {
  const map = new Map<SectionCategory, SectionDefinition<unknown>>();

  return {
    register(def) {
      if (map.has(def.id)) {
        throw new Error(`Section "${def.id}" is already registered.`);
      }
      map.set(def.id, def as SectionDefinition<unknown>);
    },
    get(id) {
      return map.get(id);
    },
    list() {
      return [...map.values()];
    },
    hasVariant(id, variantId) {
      const def = map.get(id);
      return Boolean(def?.variants.some((v) => v.id === variantId));
    },
    validatePreset(preset) {
      const errors: string[] = [];
      for (const item of preset.items) {
        const def = map.get(item.sectionTypeId);
        if (!def) {
          errors.push(`Missing section "${item.sectionTypeId}" for preset "${preset.id}".`);
          continue;
        }
        if (!def.variants.some((v) => v.id === item.variantId)) {
          errors.push(`Missing variant "${item.variantId}" on section "${item.sectionTypeId}".`);
        }
      }
      return errors;
    },
  };
}
