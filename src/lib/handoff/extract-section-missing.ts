import type { AuthorityField, MissingInfoItem, SectionHandoffItem } from "@/types";

function isAuthorityField(v: unknown): v is AuthorityField<unknown> {
  return Boolean(v && typeof v === "object" && "authority" in v);
}

/** Scans one section's spec & media for H1/H5 unspecified or missing items. */
export function scanSectionMissing(item: SectionHandoffItem): MissingInfoItem[] {
  const out: MissingInfoItem[] = [];
  if (!item.spec) {
    out.push({
      scope: "section", instanceId: item.instanceId, fieldPath: "spec",
      reason: `Section type "${item.sectionTypeId}" is not registered.`,
      actionRequired: "Register section definition in SectionRegistry.",
    });
    return out;
  }
  for (const [key, val] of Object.entries(item.spec)) {
    if (isAuthorityField(val) && val.authority === "unspecified") {
      out.push({
        scope: "section", instanceId: item.instanceId, fieldPath: `spec.${key}`,
        reason: val.note ?? "Marked unspecified (H1/H5).",
        actionRequired: "Do not invent; ask or defer to visual reference.",
      });
    }
  }
  if (item.spec.media && item.spec.media.assetStatus !== "ok") {
    out.push({
      scope: "section", instanceId: item.instanceId, fieldPath: "spec.media.assetStatus",
      reason: `Asset status is "${item.spec.media.assetStatus}".`,
      actionRequired: "Upload final asset in NakshatraStudio or keep placeholder.",
    });
  }
  return out;
}
