import type { Page, PageSectionInstance, SectionCategory, SurfaceVariant } from "@/types";
import { sectionRegistry } from "@/sections";

const reindex = (sections: PageSectionInstance[]): PageSectionInstance[] =>
  sections.map((s, order) => ({ ...s, order }));

export function appendSection(page: Page, typeId: SectionCategory, variantId?: string): { page: Page; instanceId: string } {
  const def = sectionRegistry.get(typeId);
  if (!def) throw new Error(`Unknown section type: ${typeId}`);
  const instanceId = crypto.randomUUID();
  const next: PageSectionInstance = {
    instanceId, sectionTypeId: typeId, variantId: variantId ?? def.variants[0].id,
    order: page.sections.length, surface: "inherit",
    config: structuredClone(def.defaultConfig) as Record<string, unknown>,
    referenceUrl: null, referenceHash: null,
  };
  const list = typeId === "navbar" ? [next, ...page.sections] : [...page.sections, next];
  return { page: { ...page, sections: reindex(list) }, instanceId };
}

export function reorderSections(page: Page, from: number, to: number): Page {
  if (from === to || from < 0 || to < 0 || from >= page.sections.length || to >= page.sections.length) return page;
  const copy = [...page.sections];
  const [moved] = copy.splice(from, 1);
  copy.splice(to, 0, moved);
  return { ...page, sections: reindex(copy) };
}

export function duplicateSection(page: Page, instanceId: string): { page: Page; newId: string } {
  const idx = page.sections.findIndex((s) => s.instanceId === instanceId);
  if (idx < 0) return { page, newId: instanceId };
  const newId = crypto.randomUUID();
  const clone: PageSectionInstance = { ...structuredClone(page.sections[idx]), instanceId: newId, referenceUrl: null, referenceHash: null };
  const copy = [...page.sections];
  copy.splice(idx + 1, 0, clone);
  return { page: { ...page, sections: reindex(copy) }, newId };
}

export function removeSection(page: Page, instanceId: string): Page {
  return { ...page, sections: reindex(page.sections.filter((s) => s.instanceId !== instanceId)) };
}

export function updateSectionMeta(page: Page, instanceId: string, patch: { variantId?: string; surface?: SurfaceVariant }): Page {
  return { ...page, sections: page.sections.map((s) => (s.instanceId === instanceId ? { ...s, ...patch } : s)) };
}
