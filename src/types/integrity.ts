/** 2-Layer Integrity Envelope for visual references & assets (PRD F6.3 / F0.5). */
export type ReferenceStatus = "fresh" | "stale" | "missing";

export type AssetStatus = "ok" | "placeholder" | "missing";

export interface IntegrityEnvelope {
  status: ReferenceStatus;
  compositionHash: string;
  referenceHash: string | null;
  viewportWidth: number;
  mobileReference: "unspecified";
  warning: string | null;
  actionRequired: string | null;
}
