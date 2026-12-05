import type { Page, PageSummary } from "@/types";

export function toPageSummary(p: Page): PageSummary {
  return {
    id: p.id,
    ownerId: p.ownerId,
    projectId: p.projectId,
    name: p.name,
    themePresetId: p.themePresetId,
    sectionCount: p.sections.length,
    compositionHash: p.compositionHash,
    version: p.version,
    fullPageReferenceUrl: p.fullPageReferenceUrl,
    fullPageReferenceHash: p.fullPageReferenceHash,
    updatedAt: p.updatedAt,
  };
}
