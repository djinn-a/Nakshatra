import type { Page, PageSectionInstance, PageSummary } from "@/types";
import type { PageRow, PageSummaryRow, SectionRow } from "./row-types";

export type { PageRow, PageSummaryRow, SectionRow };

export function mapSectionRow(r: SectionRow): PageSectionInstance {
  return {
    instanceId: r.instance_id, sectionTypeId: r.section_type_id, variantId: r.variant_id,
    order: r.position, surface: r.surface, config: r.config ?? {},
    referenceUrl: r.reference_url, referenceHash: r.reference_hash,
  };
}

export function mapPageRow(r: PageRow): Page {
  const sections = (r.page_sections ?? []).map(mapSectionRow).sort((a, b) => a.order - b.order);
  return {
    id: r.id, ownerId: r.owner_id, projectId: r.project_id, name: r.name,
    description: r.description, themePresetId: r.theme_preset_id,
    viewportWidth: r.viewport_width, compositionHash: r.composition_hash,
    version: r.version, sections, fullPageReferenceUrl: r.full_page_reference_url,
    fullPageReferenceHash: r.full_page_reference_hash,
    createdAt: r.created_at, updatedAt: r.updated_at,
  };
}

export function mapPageSummaryRow(r: PageSummaryRow): PageSummary {
  return {
    id: r.id, ownerId: r.owner_id, projectId: r.project_id, name: r.name,
    themePresetId: r.theme_preset_id, sectionCount: r.page_sections?.[0]?.count ?? 0,
    compositionHash: r.composition_hash, version: r.version,
    fullPageReferenceUrl: r.full_page_reference_url,
    fullPageReferenceHash: r.full_page_reference_hash, updatedAt: r.updated_at,
  };
}
