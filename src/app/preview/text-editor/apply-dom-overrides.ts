import type { TextOverrideMap, VariantTextManifest } from "@/types";
import { scanSectionTextNodes } from "./dom-text-scanner";

const patchedNodes = new WeakSet<Text>();

export function applyTextOverridesToRoot(
  root: HTMLElement,
  overrides: TextOverrideMap,
  manifest: VariantTextManifest | null,
  config?: Record<string, unknown>,
): void {
  const scanned = scanSectionTextNodes(root, manifest, config);
  for (const item of scanned) {
    if (item.element.isContentEditable) continue;
    if (item.configKey) continue;
    const next = overrides[item.slotId];
    if (next !== undefined) {
      if ((item.node.nodeValue ?? "").trim() !== next) item.node.nodeValue = next;
      if (next.includes("\n")) item.element.style.whiteSpace = "pre-line";
      patchedNodes.add(item.node);
    } else if (patchedNodes.has(item.node)) {
      item.node.nodeValue = item.defaultText;
      patchedNodes.delete(item.node);
    }
  }
}

export function observeAndApplyOverrides(
  root: HTMLElement,
  overrides: TextOverrideMap,
  manifest: VariantTextManifest | null,
  config?: Record<string, unknown>,
): () => void {
  let patching = false;
  const run = () => {
    if (patching) return;
    patching = true;
    try { applyTextOverridesToRoot(root, overrides, manifest, config); }
    finally { patching = false; }
  };

  run();
  if (Object.keys(overrides).length === 0) return () => {};

  const observer = new MutationObserver(() => {
    if (!patching) run();
  });
  observer.observe(root, { childList: true, subtree: true, characterData: true });
  return () => observer.disconnect();
}
