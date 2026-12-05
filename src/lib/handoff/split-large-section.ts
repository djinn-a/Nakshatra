import type { SectionHandoffItem } from "@/types";
import { getVariantTextOverrides, stripInternalTextMeta } from "@/lib/text-content";
import { getSectionExportName, getSectionSourceFiles } from "@/sections/section-source-meta";
import { getSectionTextManifest } from "@/sections/section-text-manifests";
import { applyTextOverridesToFiles } from "./apply-text-overrides";
import { renderSectionMarkdown } from "./render-section-markdown";

export interface SectionPiece {
  label: string;
  body: string;
}

export function splitLargeSection(s: SectionHandoffItem, maxChars: number): SectionPiece[] {
  const full = renderSectionMarkdown(s);
  if (full.length <= maxChars) return [{ label: `${s.order + 1}. ${s.sectionTypeId} (${s.variantId})`, body: full }];
  const overrides = getVariantTextOverrides(s.config, s.variantId);
  const manifest = getSectionTextManifest(s.sectionTypeId, s.variantId);
  const { files } = applyTextOverridesToFiles(getSectionSourceFiles(s.sectionTypeId, s.variantId), manifest, overrides);
  const cleanConfig = stripInternalTextMeta(s.config);
  const basePath = `sections/${s.sectionTypeId}/${s.variantId}`;
  const exp = getSectionExportName(s.sectionTypeId, s.variantId);
  const head = `### ${s.order + 1}. \`${s.sectionTypeId}\` — \`${s.variantId}\` (\`${exp}\`, surface: \`${s.surface}\`)\n**Props:**\n\`\`\`json\n${JSON.stringify(cleanConfig, null, 2)}\n\`\`\``;
  const parts: SectionPiece[] = [];
  let buf = head;
  let sub = 1;
  for (const f of files) {
    const block = `**File: \`${basePath}/${f.path}\`**\n\`\`\`${f.lang}\n${f.content}\n\`\`\``;
    if (buf.length + block.length + 2 > maxChars && buf !== head) {
      parts.push({ label: `${s.order + 1}.${sub++} ${s.sectionTypeId} (${s.variantId})`, body: buf });
      buf = `### ${s.order + 1}. \`${s.sectionTypeId}\` (continued)\n\n${block}`;
    } else {
      buf = `${buf}\n\n${block}`;
    }
  }
  parts.push({ label: `${s.order + 1}.${sub} ${s.sectionTypeId} (${s.variantId})`, body: buf });
  return parts;
}
