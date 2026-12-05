import type { TextOverrideMap, TextSlotDescriptor, VariantTextManifest } from "@/types";
import type { SourceFileEntry } from "@/sections/section-source-meta";

export interface CustomizedCopyEntry {
  label: string;
  value: string;
}

function formatReplacement(value: string, kind: TextSlotDescriptor["sourceSpan"]["kind"]): string {
  if (kind === "string-literal") return JSON.stringify(value);
  if (kind === "template-literal") {
    return `\`${value.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${")}\``;
  }
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\{/g, '{"{"}').replace(/\}/g, '{"}"}');
}

export function applyTextOverridesToFiles(
  files: SourceFileEntry[],
  manifest: VariantTextManifest | null,
  overrides: TextOverrideMap,
): { files: SourceFileEntry[]; customized: CustomizedCopyEntry[] } {
  if (!manifest || Object.keys(overrides).length === 0) return { files, customized: [] };

  const byFile = new Map<string, { slot: TextSlotDescriptor; value: string }[]>();
  const customized: CustomizedCopyEntry[] = [];

  for (const slot of manifest.slots) {
    const next = overrides[slot.id];
    if (next === undefined || next === slot.defaultText) continue;
    customized.push({ label: slot.label, value: next });
    const list = byFile.get(slot.sourceSpan.file) ?? [];
    list.push({ slot, value: next });
    byFile.set(slot.sourceSpan.file, list);
  }

  const baked = files.map((file) => {
    const edits = byFile.get(file.path);
    if (!edits || edits.length === 0) return file;
    let content = file.content;
    const sorted = [...edits].sort((a, b) => b.slot.sourceSpan.start - a.slot.sourceSpan.start);
    for (const { slot, value } of sorted) {
      const { start, end, kind } = slot.sourceSpan;
      if (start < 0 || end > content.length || start > end) continue;
      content = content.slice(0, start) + formatReplacement(value, kind) + content.slice(end);
    }
    return { ...file, content };
  });

  return { files: baked, customized };
}
