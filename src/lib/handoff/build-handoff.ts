import type { Page, PageHandoffPackage, SectionHandoffPackage } from "@/types";
import { HANDOFF_SCHEMA_VERSION } from "@/types";
import type { SectionRegistry } from "@/lib/registry";
import type { HandoffThemeMode } from "./adaptive-theme-snippet";
import { buildCodeBundle, buildSingleSectionSnippet, buildThemeCss } from "./build-code-bundle";
import { buildSectionItem, buildThemeSummary } from "./build-section-item";
import { extractMissingInfo } from "./extract-missing-info";
import { renderHandoffMarkdown } from "./render-handoff-markdown";

export interface HandoffBuildOptions { themeMode?: HandoffThemeMode; }

export function buildPageHandoff(page: Page, registry: SectionRegistry, options?: HandoffBuildOptions): PageHandoffPackage {
  const themeMode = options?.themeMode ?? "adaptive";
  const ordered = [...page.sections].sort((a, b) => a.order - b.order);
  const sections = ordered.map((s) => buildSectionItem(page, s, registry));
  const theme = buildThemeSummary(page);
  const codeBundle = buildCodeBundle(page, sections, themeMode);
  const missingInfo = extractMissingInfo(sections);
  const markdown = renderHandoffMarkdown({
    title: page.name, pageId: page.id, compositionHash: page.compositionHash, themeMode,
    theme, themeCss: codeBundle.themeCss, codeBundle, sections, missingInfo,
  });
  return {
    schemaVersion: HANDOFF_SCHEMA_VERSION, mode: "reproduction", pageId: page.id,
    pageName: page.name, compositionHash: page.compositionHash,
    theme, codeBundle, sections, missingInfo, markdown,
  };
}

export function buildSectionHandoff(
  page: Page, instanceId: string, registry: SectionRegistry, options?: HandoffBuildOptions,
): SectionHandoffPackage | null {
  const found = page.sections.find((s) => s.instanceId === instanceId);
  if (!found) return null;
  const themeMode = options?.themeMode ?? "adaptive";
  const section = buildSectionItem(page, found, registry);
  const theme = buildThemeSummary(page);
  const themeCss = buildThemeCss(page, themeMode);
  const missingInfo = extractMissingInfo([section]);
  const snippet = buildSingleSectionSnippet(page, section, themeMode);
  const markdown = renderHandoffMarkdown({
    title: `${page.name} / ${section.sectionTypeId}`, pageId: page.id, themeMode,
    theme, themeCss, codeBundle: { themeCss, pageTsx: snippet }, sections: [section], missingInfo,
  });
  return {
    schemaVersion: HANDOFF_SCHEMA_VERSION, mode: "reproduction", pageId: page.id,
    pageName: page.name, theme, themeCss, section, missingInfo, markdown,
  };
}
