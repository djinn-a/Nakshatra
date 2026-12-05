import type { IntegrityEnvelope } from "@/types";

export function buildIntegrityEnvelope(
  compositionHash: string,
  referenceHash: string | null,
  viewportWidth = 1440,
): IntegrityEnvelope {
  if (!referenceHash) {
    return {
      status: "missing",
      compositionHash,
      referenceHash: null,
      viewportWidth,
      mobileReference: "unspecified",
      warning: "No 1440px visual reference captured yet; rely on verified specs.",
      actionRequired: "Open page in NakshatraStudio to capture visual reference.",
    };
  }
  if (referenceHash !== compositionHash) {
    return {
      status: "stale",
      compositionHash,
      referenceHash,
      viewportWidth,
      mobileReference: "unspecified",
      warning:
        "Visual reference WebP is older than latest edits. Trust verified specs for copy/tokens.",
      actionRequired: "Re-save or refresh visual capture in NakshatraStudio.",
    };
  }
  return {
    status: "fresh",
    compositionHash,
    referenceHash,
    viewportWidth,
    mobileReference: "unspecified",
    warning: null,
    actionRequired: null,
  };
}
