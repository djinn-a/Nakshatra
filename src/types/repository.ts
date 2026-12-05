import type { Page, PageSectionInstance } from "./page";
import type { SectionCategory } from "./section";
import type { UpdateReferencesInput } from "./storage";
import type { SurfaceVariant, ThemePresetId } from "./theme";

export interface PagePreviewSnap {
  sectionTypeId: SectionCategory; variantId: string; surface: SurfaceVariant; config: Record<string, unknown>;
}

export interface PageSummary {
  id: string; ownerId: string; projectId: string | null; name: string; themePresetId: ThemePresetId;
  sectionCount: number; leadSection?: PagePreviewSnap | null; compositionHash: string; version: number;
  fullPageReferenceUrl: string | null; fullPageReferenceHash: string | null; updatedAt: string;
}

export interface CreatePageInput {
  ownerId: string; projectId?: string | null; name: string; description?: string;
  themePresetId: ThemePresetId; sections?: PageSectionInstance[];
}

export interface SavePageInput {
  pageId: string; ownerId: string; expectedVersion: number; name: string; description: string;
  themePresetId: ThemePresetId; sections: PageSectionInstance[];
}

export interface PageRepository {
  listByOwner(ownerId: string, projectId?: string): Promise<PageSummary[]>;
  getById(ownerId: string, pageId: string): Promise<Page | null>;
  create(input: CreatePageInput): Promise<Page>;
  saveWithLock(input: SavePageInput): Promise<Page>;
  updateReferences(input: UpdateReferencesInput): Promise<Page>;
  rename(ownerId: string, pageId: string, name: string): Promise<Page>;
  duplicate(ownerId: string, pageId: string, newName: string): Promise<Page>;
  delete(ownerId: string, pageId: string): Promise<void>;
}
