import type { SectionHandoffItem } from "@/types";
import { getVariantTextOverrides, stripInternalTextMeta } from "@/lib/text-content";
import { getSectionExportName, getSectionSourceFiles } from "@/sections/section-source-meta";
import { getSectionTextManifest } from "@/sections/section-text-manifests";
import { applyTextOverridesToFiles } from "./apply-text-overrides";

export function renderSectionMarkdown(s: SectionHandoffItem): string {
  const exportName = getSectionExportName(s.sectionTypeId, s.variantId);
  const basePath = `sections/${s.sectionTypeId}/${s.variantId}`;
  const header = `### ${s.order + 1}. \`${s.sectionTypeId}\` — variant \`${s.variantId}\` (\`${exportName}\`, surface: \`${s.surface}\`)`;
  const meta = `- **Instance ID:** \`${s.instanceId}\` | **Surface Tokens:** \`${JSON.stringify(s.resolvedTokens)}\``;
  const cleanConfig = stripInternalTextMeta(s.config);
  const configBlock = ["**Active Props (`config`):**", "```json", JSON.stringify(cleanConfig, null, 2), "```"].join("\n");

  const overrides = getVariantTextOverrides(s.config, s.variantId);
  const manifest = getSectionTextManifest(s.sectionTypeId, s.variantId);
  const { files, customized } = applyTextOverridesToFiles(getSectionSourceFiles(s.sectionTypeId, s.variantId), manifest, overrides);

  const summaryBlock = customized.length > 0
    ? ["**Customized Copy Summary (preserve verbatim):**", ...customized.map((c) => `- **${c.label}:** ${JSON.stringify(c.value)}`)].join("\n")
    : null;

  const codeBlock = files.length > 0
    ? files.map((f) => `**File: \`${basePath}/${f.path}\`**\n\`\`\`${f.lang}\n${f.content}\n\`\`\``).join("\n\n")
    : s.sourceCode
      ? ["**Exact Component Source:**", "```tsx", s.sourceCode, "```"].join("\n")
      : "- **Source:** `unspecified` (unregistered section)";

  return [header, meta, configBlock, summaryBlock, codeBlock].filter(Boolean).join("\n\n");
}
