import type { Page } from "@/types";
import type { HandoffThemeMode } from "./adaptive-theme-snippet";

export function buildMcpPointerPrompt(page: Page, themeMode: HandoffThemeMode, instanceId?: string): string {
  const themeNote =
    themeMode === "adaptive"
      ? "Use Adaptive Light + Dark mode (prefers-color-scheme + .dark class + useAdaptiveTheme hook)."
      : `Lock theme to ${themeMode === "dark" ? "midnight-dark (Dark Only)" : "minimal-light (Light Only)"}.`;

  if (instanceId) {
    const sec = page.sections.find((s) => s.instanceId === instanceId);
    const label = sec ? `${sec.sectionTypeId}/${sec.variantId}` : instanceId;
    return [
      `Use the connected NakshatraStudio MCP server to fetch section \`${label}\` (instanceId: \`${instanceId}\`) from page \`${page.id}\` ("${page.name}") via \`get_section\`.`,
      themeNote,
      "Reproduce its exact TSX, CSS Modules, responsive breakpoints, and props 1:1 into this repository.",
    ].join("\n");
  }

  const list = [...page.sections].sort((a, b) => a.order - b.order).map((s, i) => `${i + 1}. ${s.sectionTypeId}/${s.variantId}`).join(", ");
  return [
    `Use the connected NakshatraStudio MCP server to fetch page \`${page.id}\` ("${page.name}") via \`get_page_handoff\` (or fetch each section via \`get_section\` if large).`,
    `Ordered sections (${page.sections.length}): ${list}.`,
    themeNote,
    "Reproduce every section 1:1 with exact TSX, CSS Modules, responsive breakpoints, and assemble them in Page.tsx without dropping any section.",
  ].join("\n");
}
