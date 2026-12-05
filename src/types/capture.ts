import type { ReferenceKind } from "./visual-reference";

export const CAPTURE_DEFAULTS = {
  format: "image/webp" as const,
  extension: "webp" as const,
  viewportWidth: 1440,
  pixelRatio: 1,
  quality: 0.85,
} as const;

export const CAPTURE_BUDGET = {
  sectionTargetBytes: 400_000,
  sectionHardCapBytes: 1_000_000,
  fullPageTargetBytes: 1_200_000,
  fullPageHardCapBytes: 2_500_000,
} as const;

export type BudgetVerdict = "ok" | "over-target" | "over-hard-cap";

export interface CaptureTarget {
  kind: ReferenceKind;
  pageId: string;
  instanceId?: string;
  expectedHash: string;
  element: HTMLElement;
}

export interface CaptureResult {
  kind: ReferenceKind;
  instanceId: string | null;
  referenceHash: string;
  imageBuffer: Uint8Array;
  mimeType: typeof CAPTURE_DEFAULTS.format;
  viewportWidth: number;
  byteLength: number;
  budgetVerdict: BudgetVerdict;
}

export interface BatchCapturePlan {
  dirtySectionIds: string[];
  needsFullPage: boolean;
  compositionHash: string;
}

/** Swappable capture interface (Phase 1: modern-screenshot; Phase 3: Playwright). */
export interface ReferenceCaptureService {
  capture(target: CaptureTarget, signal?: AbortSignal): Promise<CaptureResult>;
}
