import type { HandoffCodeBundle, HandoffThemeSummary, MissingInfoItem, SectionHandoffItem } from "@/types";
import { SHARED_FONTS_SOURCE } from "@/sections/section-source-meta";
import { buildAdaptiveThemeHookSnippet, type HandoffThemeMode } from "./adaptive-theme-snippet";
import { PORTABLE_SECTION_TYPES_SNIPPET } from "./portable-types-snippet";
import { renderExportManifestBlock } from "./render-export-manifest";
import { renderSectionMarkdown } from "./render-section-markdown";

const HEADER_RULES = [
  "## 1. Hybrid Reproduction & Integration Rules (Code-First H1–H5)",
  "- **1:1 Visual, Responsive & Motion Fidelity:** Preserve each section's exact JSX structure, Tailwind responsive classes (`sm:`, `md:`, `lg:`), CSS Modules, keyframes, and CSS custom properties.",
  "- **Repo-Native Integration (Default):** Adapt folder paths, import aliases, and framework glue to match the target repository's conventions — OR drop in the unified `lib/` + `sections/` files verbatim.",
  "- **Do NOT Redesign (H3/H4) & Explicit Missing Info (H5):** Never invent styles, reorder/drop sections, or leave broken studio `/assets/...` paths unreplaced.",
].join("\n");

function renderThemeBlock(theme: HandoffThemeSummary, themeCss: string, mode: HandoffThemeMode): string {
  const heading = mode === "adaptive"
    ? "## 3. Adaptive Theme (Light + Dark via `prefers-color-scheme` & `.dark`) & Shared Portable Files"
    : `## 3. Theme Preset (\`${theme.presetId}\` — ${theme.name}) & Shared Portable Files`;
  const fonts = SHARED_FONTS_SOURCE ? `\n\n### File: \`lib/fonts.ts\` (attach \`playfair.variable\`, \`dmSans.variable\`, \`cormorant.variable\`, \`plusJakartaSans.variable\`, \`poppins.variable\`, \`ibmPlexSans.variable\` to \`<html>\`)\n\`\`\`ts\n${SHARED_FONTS_SOURCE}\n\`\`\`` : "";
  const types = `\n\n### File: \`lib/section-types.ts\`\n\`\`\`ts\n${PORTABLE_SECTION_TYPES_SNIPPET}\n\`\`\``;
  const hook = mode === "adaptive" ? `\n\n### File: \`lib/use-adaptive-theme.ts\` (live device Light/Dark + \`.dark\` hook)\n\`\`\`ts\n${buildAdaptiveThemeHookSnippet(theme.presetId)}\n\`\`\`` : "";
  return [heading, "```css", themeCss, "```"].join("\n") + fonts + types + hook;
}

function renderMissingBlock(missing: MissingInfoItem[]): string {
  if (missing.length === 0) return "## 6. Missing / Unspecified Items (H5)\n- None. All sections and theme tokens are verified.";
  const lines = missing.map((m) => `- **[${m.scope}${m.instanceId ? `:${m.instanceId}` : ""}] \`${m.fieldPath}\`:** ${m.reason} *(Action: ${m.actionRequired})*`);
  return ["## 6. Missing / Unspecified Items (H5 — Do Not Invent)", ...lines].join("\n");
}

export interface RenderHandoffParams {
  title: string; pageId: string; compositionHash?: string; themeMode?: HandoffThemeMode;
  theme: HandoffThemeSummary; themeCss: string; codeBundle?: HandoffCodeBundle;
  sections: SectionHandoffItem[]; missingInfo: MissingInfoItem[];
}

export function renderFoundationMarkdown(p: RenderHandoffParams): string {
  const mode = p.themeMode ?? "adaptive";
  const meta = [`# NakshatraStudio Portable Code-First Handoff — ${p.title}`, `- **Page ID:** \`${p.pageId}\`${p.compositionHash ? ` | **Composition Hash:** \`${p.compositionHash}\`` : ""} | **Theme Mode:** \`${mode}\``].join("\n");
  const pageBlock = p.codeBundle ? `## 4. Usage Assembly (\`Page.tsx\`)\n\`\`\`tsx\n${p.codeBundle.pageTsx}\n\`\`\`` : null;
  return [meta, HEADER_RULES, renderExportManifestBlock(p.sections), renderThemeBlock(p.theme, p.themeCss, mode), pageBlock].filter(Boolean).join("\n\n");
}

export function renderHandoffMarkdown(p: RenderHandoffParams): string {
  const sectionBlock = ["## 5. Ordered Sections (Sanitized Portable TSX + CSS Modules + Schema + Props)", ...p.sections.map(renderSectionMarkdown)].join("\n\n");
  return [renderFoundationMarkdown(p), sectionBlock, renderMissingBlock(p.missingInfo)].join("\n\n");
}
