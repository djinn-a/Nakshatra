import type { Page, UpdateReferencesInput } from "@/types";
import { computeSectionHash } from "@/lib/hash/composition-hash";
import { NotFoundError } from "@/lib/http/api-errors";
import { createSupabaseDataClient } from "./client";

type FetchPageFn = (ownerId: string, pageId: string) => Promise<Page | null>;

/**
 * Patches reference URLs/hashes in Supabase without bumping `pages.version`.
 * Enforces server-side hash guard so stale uploads never corrupt newer edits.
 */
export async function updateSupabasePageReferences(
  input: UpdateReferencesInput,
  getById: FetchPageFn,
  useAdmin = false,
): Promise<Page> {
  const cur = await getById(input.ownerId, input.pageId);
  if (!cur) throw new NotFoundError(`Page not found: ${input.pageId}`);
  const client = await createSupabaseDataClient(useAdmin);

  if (input.fullPage && input.fullPage.referenceHash === cur.compositionHash) {
    const { error } = await client.from("pages").update({
      full_page_reference_url: input.fullPage.referenceUrl,
      full_page_reference_hash: input.fullPage.referenceHash,
    }).eq("id", input.pageId).eq("owner_id", input.ownerId);
    if (error) throw new Error(error.message);
  }

  if (input.sections && input.sections.length > 0) {
    const valid = input.sections.filter((p) => {
      const sec = cur.sections.find((s) => s.instanceId === p.instanceId);
      return sec ? computeSectionHash(sec, cur.themePresetId) === p.referenceHash : false;
    });
    await Promise.all(valid.map(async (p) => {
      const { error } = await client.from("page_sections").update({
        reference_url: p.referenceUrl, reference_hash: p.referenceHash,
      }).eq("page_id", input.pageId).eq("instance_id", p.instanceId);
      if (error) throw new Error(error.message);
    }));
  }

  return (await getById(input.ownerId, input.pageId))!;
}
