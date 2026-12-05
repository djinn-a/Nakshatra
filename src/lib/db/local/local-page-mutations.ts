import { randomUUID } from "node:crypto";
import { VersionConflictError, type Page, type SavePageInput } from "@/types";
import { computeCompositionHash } from "@/lib/hash/composition-hash";
import { NotFoundError } from "@/lib/http/api-errors";
import { mutateLocalDb } from "./local-store";

export async function saveLocalPageWithLock(input: SavePageInput): Promise<Page> {
  return mutateLocalDb((db) => {
    const idx = db.pages.findIndex((p) => p.id === input.pageId && p.ownerId === input.ownerId);
    if (idx === -1) throw new NotFoundError(`Page not found: ${input.pageId}`);
    const cur = db.pages[idx];
    if (cur.version !== input.expectedVersion) throw new VersionConflictError(structuredClone(cur));
    const sections = input.sections.map((s, i) => ({ ...s, order: i }));
    const updated: Page = {
      ...cur, name: input.name.trim(), description: input.description, themePresetId: input.themePresetId,
      sections, compositionHash: computeCompositionHash(input.themePresetId, sections),
      version: cur.version + 1, updatedAt: new Date().toISOString(),
    };
    db.pages[idx] = updated;
    return structuredClone(updated);
  });
}

export async function renameLocalPage(ownerId: string, pageId: string, name: string): Promise<Page> {
  return mutateLocalDb((db) => {
    const page = db.pages.find((p) => p.id === pageId && p.ownerId === ownerId);
    if (!page) throw new NotFoundError(`Page not found: ${pageId}`);
    page.name = name.trim();
    page.updatedAt = new Date().toISOString();
    return structuredClone(page);
  });
}

export async function duplicateLocalPage(ownerId: string, pageId: string, newName: string): Promise<Page> {
  return mutateLocalDb((db) => {
    const src = db.pages.find((p) => p.id === pageId && p.ownerId === ownerId);
    if (!src) throw new NotFoundError(`Page not found: ${pageId}`);
    const now = new Date().toISOString();
    const sections = src.sections.map((s, i) => ({
      ...structuredClone(s), instanceId: randomUUID(), order: i, referenceUrl: null, referenceHash: null,
    }));
    const copy: Page = {
      ...structuredClone(src), id: randomUUID(), name: newName.trim(), version: 1,
      sections, fullPageReferenceUrl: null, fullPageReferenceHash: null, createdAt: now, updatedAt: now,
    };
    db.pages.push(copy);
    return structuredClone(copy);
  });
}
