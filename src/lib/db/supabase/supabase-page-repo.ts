import type { CreatePageInput, Page, PageRepository, PageSummary, SavePageInput, UpdateReferencesInput } from "@/types";
import { computeCompositionHash } from "@/lib/hash/composition-hash";
import { createSupabaseDataClient } from "./client";
import { mapPageRow, mapPageSummaryRow, type PageRow, type PageSummaryRow } from "./row-mappers";
import { duplicateSupabasePage, renameSupabasePage, saveSupabasePageWithLock } from "./supabase-page-mutations";
import { updateSupabasePageReferences } from "./supabase-reference-update";

export class SupabasePageRepository implements PageRepository {
  constructor(private readonly useAdmin = false) {}
  async listByOwner(ownerId: string, projectId?: string): Promise<PageSummary[]> {
    let q = (await createSupabaseDataClient(this.useAdmin)).from("pages").select("*, page_sections(count)").eq("owner_id", ownerId);
    if (projectId) q = q.eq("project_id", projectId);
    const { data, error } = await q.order("updated_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []).map((r) => mapPageSummaryRow(r as PageSummaryRow));
  }
  async getById(ownerId: string, pageId: string): Promise<Page | null> {
    const { data, error } = await (await createSupabaseDataClient(this.useAdmin)).from("pages")
      .select("*, page_sections(*)").eq("id", pageId).eq("owner_id", ownerId).maybeSingle();
    if (error) throw new Error(error.message);
    return data ? mapPageRow(data as PageRow) : null;
  }
  async create(input: CreatePageInput): Promise<Page> {
    const client = await createSupabaseDataClient(this.useAdmin);
    const sections = (input.sections ?? []).map((s, i) => ({ ...s, order: i }));
    const { data, error } = await client.from("pages").insert({
      owner_id: input.ownerId, project_id: input.projectId ?? null, name: input.name.trim(),
      description: input.description ?? "", theme_preset_id: input.themePresetId,
      composition_hash: computeCompositionHash(input.themePresetId, sections),
    }).select("id").single();
    if (error) throw new Error(error.message);
    if (sections.length > 0) {
      const { error: secErr } = await client.from("page_sections").insert(sections.map((s) => ({
        instance_id: s.instanceId, page_id: data.id, section_type_id: s.sectionTypeId,
        variant_id: s.variantId, position: s.order, surface: s.surface,
        config: s.config, reference_url: s.referenceUrl, reference_hash: s.referenceHash,
      })));
      if (secErr) throw new Error(secErr.message);
    }
    return (await this.getById(input.ownerId, data.id))!;
  }
  saveWithLock = (i: SavePageInput) => saveSupabasePageWithLock(i, this.getById.bind(this), this.useAdmin);
  updateReferences = (i: UpdateReferencesInput) => updateSupabasePageReferences(i, this.getById.bind(this), this.useAdmin);
  rename = (o: string, p: string, n: string) => renameSupabasePage(o, p, n, this.getById.bind(this), this.useAdmin);
  duplicate = (o: string, p: string, n: string) => duplicateSupabasePage(o, p, n, this.getById.bind(this), this.useAdmin);
  delete = async (ownerId: string, pageId: string): Promise<void> => {
    const { error } = await (await createSupabaseDataClient(this.useAdmin)).from("pages").delete().eq("id", pageId).eq("owner_id", ownerId);
    if (error) throw new Error(error.message);
  };
}