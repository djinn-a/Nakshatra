import type { VariantTextManifest } from "@/types";
import { buildSlotId, normalizeTextKey } from "@/lib/text-content";

const originalTextMap = new WeakMap<Text, string>();
const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "PATH", "DEFS", "TITLE"]);

export interface ScannedTextNode {
  node: Text; element: HTMLElement; slotId: string; defaultText: string; configKey?: string;
}

export function scanSectionTextNodes(
  root: HTMLElement, manifest: VariantTextManifest | null, config?: Record<string, unknown>,
): ScannedTextNode[] {
  const byNorm = new Map<string, { id: string; configKey?: string; defaultText: string }[]>();
  const add = (raw: string, e: { id: string; configKey?: string; defaultText: string }) => {
    const k = normalizeTextKey(raw);
    if (k) byNorm.set(k, [...(byNorm.get(k) ?? []), e]);
  };
  for (const s of manifest?.slots ?? []) {
    const entry = { id: s.id, configKey: s.configKey, defaultText: s.defaultText };
    add(s.defaultText, entry);
    const cur = s.configKey ? config?.[s.configKey] : undefined;
    if (typeof cur === "string" && cur.trim() && cur !== s.defaultText) add(cur, entry);
  }
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const counts = new Map<string, number>();
  const results: ScannedTextNode[] = [];
  for (let n = walker.nextNode() as Text | null; n; n = walker.nextNode() as Text | null) {
    const el = n.parentElement;
    if (!el || SKIP_TAGS.has(el.tagName) || el.closest("svg, [data-no-text-edit]")) continue;
    const orig = originalTextMap.get(n) ?? n.nodeValue ?? "";
    const trimmed = orig.trim();
    if (trimmed.length < 2) continue;
    if (!originalTextMap.has(n)) originalTextMap.set(n, orig);
    const norm = normalizeTextKey(trimmed);
    const occ = counts.get(norm) ?? 0;
    counts.set(norm, occ + 1);
    const list = byNorm.get(norm);
    const match = list?.[occ] ?? (list?.length === 1 && list[0].configKey ? list[0] : undefined);
    const slotId = match?.id ?? buildSlotId(trimmed, occ);
    el.dataset.nsSlot = slotId;
    results.push({ node: n, element: el, slotId, defaultText: match?.defaultText ?? trimmed, configKey: match?.configKey });
  }
  return results;
}
