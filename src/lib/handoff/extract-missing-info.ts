import type { MissingInfoItem, SectionHandoffItem } from "@/types";
import { scanSectionMissing } from "./extract-section-missing";

/** Collects per-section H5 spec & asset gaps. */
export function extractMissingInfo(sections: SectionHandoffItem[]): MissingInfoItem[] {
  const items: MissingInfoItem[] = [];
  for (const s of sections) {
    items.push(...scanSectionMissing(s));
  }
  return items;
}
