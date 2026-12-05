import type { ReferenceStatus } from "./integrity";

export type ReferenceKind = "full-page" | "section";

export interface ReferencePathInput {
  ownerId: string;
  pageId: string;
  instanceId?: string;
}

export interface VisualReference {
  kind: ReferenceKind;
  pageId: string;
  instanceId: string | null;
  storagePath: string;
  url: string;
  referenceHash: string;
  viewportWidth: number;
  status: ReferenceStatus;
  capturedAt: string;
}
