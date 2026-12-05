import type { AssetUploadInput, UploadedAsset } from "./asset";

export type ReferenceMimeType = "image/webp" | "image/png";

export interface StoredReference {
  storagePath: string;
  url: string;
  referenceHash: string;
  mimeType: ReferenceMimeType;
  byteLength: number;
}

export interface PutReferenceInput {
  ownerId: string;
  pageId: string;
  instanceId?: string;
  referenceHash: string;
  mimeType?: ReferenceMimeType;
  imageBuffer: Uint8Array;
}

export interface ReferenceStorage {
  putReference(input: PutReferenceInput): Promise<StoredReference>;
  getReferenceBuffer(storagePath: string): Promise<Uint8Array | null>;
  deleteSectionReference(ownerId: string, pageId: string, instanceId: string): Promise<void>;
  deletePageReferences(ownerId: string, pageId: string): Promise<void>;
  putAsset(input: AssetUploadInput): Promise<UploadedAsset>;
  deletePageAssets(ownerId: string, pageId: string): Promise<void>;
  /** Retries any failed deletes recorded in storage_cleanup_queue. */
  drainCleanupQueue(): Promise<number>;
}

export interface SectionReferencePatch {
  instanceId: string;
  referenceUrl: string;
  referenceHash: string;
}

export interface UpdateReferencesInput {
  ownerId: string;
  pageId: string;
  fullPage?: { referenceUrl: string; referenceHash: string };
  sections?: SectionReferencePatch[];
}
