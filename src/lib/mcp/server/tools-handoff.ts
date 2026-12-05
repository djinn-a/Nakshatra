import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import { getPageRepository } from "@/lib/db";
import { buildPageHandoff } from "@/lib/handoff";
import { createMcpError } from "@/lib/mcp/mcp-errors";
import { sectionRegistry } from "@/sections";
import { getSectionExportManifest } from "@/sections/section-export-manifests";
import { errResult, type McpToolContext } from "./tool-helpers";

export async function handleGetPageHandoff(
  ctx: McpToolContext,
  pageId: string,
): Promise<CallToolResult> {
  const page = await getPageRepository({ admin: true }).getById(ctx.ownerId, pageId);
  if (!page) {
    return errResult(
      createMcpError("PAGE_NOT_FOUND", `Page '${pageId}' was not found.`, "Call list_pages to discover valid page IDs.", false),
    );
  }
  if (page.sections.length === 0) {
    return errResult(
      createMcpError("COMPOSITION_EMPTY", `Page '${page.name}' has 0 sections.`, "Add at least one section in NakshatraStudio before requesting a handoff.", false),
    );
  }
  const pkg = buildPageHandoff(page, sectionRegistry);
  const { markdown, sections, ...rest } = pkg;
  const lightSections = sections.map(({ sourceCode: _omit, ...s }) => ({
    ...s,
    exportManifest: getSectionExportManifest(s.sectionTypeId, s.variantId),
  }));
  return {
    content: [
      { type: "text", text: markdown },
      { type: "text", text: JSON.stringify({ ...rest, sections: lightSections }, null, 2) },
    ],
  };
}
