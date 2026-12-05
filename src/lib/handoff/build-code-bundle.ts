import type { HandoffCodeBundle, Page, SectionHandoffItem } from "@/types";
import { collectTimelineScopes } from "@/lib/motion-bridge/collect-timeline-scopes";
import { getSectionExportName } from "@/sections/section-source-meta";
import type { HandoffThemeMode } from "./adaptive-theme-snippet";
import { buildAdaptiveThemeCss } from "./build-adaptive-css";
import { buildSectionJsxCall, buildThemeBindings } from "./build-theme-bindings";

export function buildThemeCss(page: Page, themeMode: HandoffThemeMode = "adaptive"): string {
  return buildAdaptiveThemeCss(page.themePresetId, themeMode);
}

function assembleTsx(page: Page, sections: SectionHandoffItem[], scope: string | undefined, themeMode: HandoffThemeMode): string {
  const seen = new Set<string>();
  const imports: string[] = [];
  const slotAttr = scope ? ' data-section-slot=""' : "";
  const blocks = sections.map((s) => {
    const comp = getSectionExportName(s.sectionTypeId, s.variantId);
    const key = `${s.sectionTypeId}/${s.variantId}:${comp}`;
    if (!seen.has(key)) { seen.add(key); imports.push(`import { ${comp} } from "./sections/${s.sectionTypeId}/${s.variantId}";`); }
    return buildSectionJsxCall(s, slotAttr);
  });
  const scopeProp = scope ? `, timelineScope: ${JSON.stringify(scope)}` : "";
  const header = themeMode === "adaptive" ? ['"use client";', ""] : [];
  const hookLine = themeMode === "adaptive" ? ["  const { preset: THEME_PRESET, surfaceTokens: SURFACE_TOKENS } = useAdaptiveTheme();"] : [];
  return [
    ...header, ...imports, ...buildThemeBindings(page, themeMode), "",
    "export default function ComposedPage() {",
    ...hookLine,
    "  return (",
    `    <main className="relative min-h-screen" style={{ background: "var(--ns-bg)", color: "var(--ns-fg)", fontFamily: "var(--ns-font-body)", overflowX: "clip"${scopeProp} }}>`,
    ...blocks, "    </main>", "  );", "}",
  ].join("\n");
}

export function buildCodeBundle(page: Page, sections: SectionHandoffItem[], themeMode: HandoffThemeMode = "adaptive"): HandoffCodeBundle {
  return { themeCss: buildThemeCss(page, themeMode), pageTsx: assembleTsx(page, sections, collectTimelineScopes(page.sections), themeMode) };
}

export function buildSingleSectionSnippet(page: Page, section: SectionHandoffItem, themeMode: HandoffThemeMode = "adaptive"): string {
  const matched = page.sections.filter((s) => s.instanceId === section.instanceId);
  return assembleTsx(page, [section], collectTimelineScopes(matched), themeMode);
}
