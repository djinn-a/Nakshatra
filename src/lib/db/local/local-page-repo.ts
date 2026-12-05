import { randomUUID } from "node:crypto";
import type { CreatePageInput, Page, PageRepository, PageSummary } from "@/types";
import { computeCompositionHash } from "@/lib/hash/composition-hash";
import { mutateLocalDb, readLocalDb } from "./local-store";
import { duplicateLocalPage, renameLocalPage, saveLocalPageWithLock } from "./local-page-mutations";
import { updateLocalPageReferences } from "./local-reference-update";

const toSummary = (p: Page): PageSummary => {
  const f = p.sections[0];
  return {
    id: p.id, ownerId: p.ownerId, projectId: p.projectId, name: p.name, themePresetId: p.themePresetId,
    sectionCount: p.sections.length, compositionHash: p.compositionHash, version: p.version,
    leadSection: f ? { sectionTypeId: f.sectionTypeId, variantId: f.variantId, surface: f.surface, config: f.config } : null,
    fullPageReferenceUrl: p.fullPageReferenceUrl, fullPageReferenceHash: p.fullPageReferenceHash, updatedAt: p.updatedAt,
  };
};

export class LocalPageRepository implements PageRepository {
  async listByOwner(ownerId: string, projectId?: string): Promise<PageSummary[]> {
    return (await readLocalDb()).pages
      .filter((p) => p.ownerId === ownerId && (projectId ? p.projectId === projectId : true))
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).map(toSummary);
  }
  async getById(ownerId: string, pageId: string): Promise<Page | null> {
    const found = (await readLocalDb()).pages.find((p) => p.id === pageId && p.ownerId === ownerId);
    return found ? structuredClone(found) : null;
  }
  async create(input: CreatePageInput): Promise<Page> {
    return mutateLocalDb((db) => {
      const now = new Date().toISOString();
      const sections = (input.sections ?? []).map((s, i) => ({ ...s, order: i }));
      const page: Page = {
        id: randomUUID(), ownerId: input.ownerId, projectId: input.projectId ?? null,
        name: input.name.trim(), description: input.description ?? "", themePresetId: input.themePresetId,
        viewportWidth: 1440, compositionHash: computeCompositionHash(input.themePresetId, sections),
        version: 1, sections, fullPageReferenceUrl: null, fullPageReferenceHash: null, createdAt: now, updatedAt: now,
      };
      db.pages.push(page);
      return structuredClone(page);
    });
  }
  saveWithLock = saveLocalPageWithLock;
  updateReferences = updateLocalPageReferences;
  rename = renameLocalPage;
  duplicate = duplicateLocalPage;
  delete = (o: string, id: string) => mutateLocalDb((db) => { db.pages = db.pages.filter((p) => !(p.id === id && p.ownerId === o)); });
}
