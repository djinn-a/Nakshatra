import { VersionConflictError, type Page, type SavePageInput } from "@/types";
import { computeCompositionHash } from "@/lib/hash/composition-hash";
import { NotFoundError } from "@/lib/http/api-errors";
import { createSupabaseDataClient } from "./client";

type FetchPageFn = (ownerId: string, pageId: string) => Promise<Page | null>;

async function mustGet(getById: FetchPageFn, ownerId: string, pageId: string): Promise<Page> {
  const page = await getById(ownerId, pageId);
  if (!page) throw new NotFoundError(`Page not found: ${pageId}`);
  return page;
}

export async function saveSupabasePageWithLock(input: SavePageInput, getById: FetchPageFn, useAdmin = false): Promise<Page> {
  const client = await createSupabaseDataClient(useAdmin);
  const sections = input.sections.map((s, i) => ({ ...s, order: i }));
  const { error } = await client.rpc("save_page_with_sections", {
    p_page_id: input.pageId, p_owner_id: input.ownerId, p_expected_version: input.expectedVersion,
    p_name: input.name.trim(), p_description: input.description, p_theme_preset_id: input.themePresetId,
    p_composition_hash: computeCompositionHash(input.themePresetId, sections), p_sections: sections,
  });
  if (error?.code === "40001") throw new VersionConflictError(await mustGet(getById, input.ownerId, input.pageId));
  if (error?.code === "P0002") throw new NotFoundError(`Page not found: ${input.pageId}`);
  if (error) throw new Error(error.message);
  return mustGet(getById, input.ownerId, input.pageId);
}

export async function renameSupabasePage(ownerId: string, pageId: string, name: string, getById: FetchPageFn, useAdmin = false): Promise<Page> {
  const client = await createSupabaseDataClient(useAdmin);
  const { error } = await client.from("pages")
    .update({ name: name.trim(), updated_at: new Date().toISOString() })
    .eq("id", pageId).eq("owner_id", ownerId);
  if (error) throw new Error(error.message);
  return mustGet(getById, ownerId, pageId);
}

export async function duplicateSupabasePage(ownerId: string, pageId: string, newName: string, getById: FetchPageFn, useAdmin = false): Promise<Page> {
  const client = await createSupabaseDataClient(useAdmin);
  const { data, error } = await client.rpc("duplicate_page", {
    p_source_page_id: pageId, p_owner_id: ownerId, p_new_name: newName.trim(),
  });
  if (error?.code === "P0002") throw new NotFoundError(`Page not found: ${pageId}`);
  if (error) throw new Error(error.message);
  return mustGet(getById, ownerId, data as string);
}