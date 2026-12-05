import type { Page, UpdateReferencesInput } from "@/types";
import { computeSectionHash } from "@/lib/hash/composition-hash";
import { NotFoundError } from "@/lib/http/api-errors";
import { mutateLocalDb } from "./local-store";

/**
 * Patches reference URLs/hashes in 1 batched local write without bumping `version`.
 * Enforces server-side hash guard so stale uploads never overwrite newer edits.
 */
export async function updateLocalPageReferences(input: UpdateReferencesInput): Promise<Page> {
  return mutateLocalDb((db) => {
    const page = db.pages.find((p) => p.id === input.pageId && p.ownerId === input.ownerId);
    if (!page) throw new NotFoundError(`Page not found: ${input.pageId}`);

    if (input.fullPage && input.fullPage.referenceHash === page.compositionHash) {
      page.fullPageReferenceUrl = input.fullPage.referenceUrl;
      page.fullPageReferenceHash = input.fullPage.referenceHash;
    }

    if (input.sections && input.sections.length > 0) {
      const byId = new Map(input.sections.map((s) => [s.instanceId, s]));
      for (const sec of page.sections) {
        const patch = byId.get(sec.instanceId);
        if (!patch) continue;
        const currentHash = computeSectionHash(sec, page.themePresetId);
        if (patch.referenceHash === currentHash) {
          sec.referenceUrl = patch.referenceUrl;
          sec.referenceHash = patch.referenceHash;
        }
      }
    }

    return structuredClone(page);
  });
}
