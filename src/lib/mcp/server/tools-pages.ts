import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import { getPageRepository, getProjectRepository } from "@/lib/db";
import { buildSectionHandoff } from "@/lib/handoff";
import { buildThemeSummary } from "@/lib/handoff/build-section-item";
import { createMcpError } from "@/lib/mcp/mcp-errors";
import { sectionRegistry } from "@/sections";
import { getSectionExportManifest } from "@/sections/section-export-manifests";
import { errResult, okJson, type McpToolContext } from "./tool-helpers";

const pageNotFound = (pageId: string) =>
  errResult(createMcpError("PAGE_NOT_FOUND", `Page '${pageId}' was not found.`, "Call list_pages to discover valid page IDs.", false));

export async function handleListProjects(ctx: McpToolContext): Promise<CallToolResult> {
  const projects = await getProjectRepository({ admin: true }).listByOwner(ctx.ownerId);
  return okJson({ count: projects.length, projects });
}

export async function handleListPages(ctx: McpToolContext, projectId?: string): Promise<CallToolResult> {
  const summaries = await getPageRepository({ admin: true }).listByOwner(ctx.ownerId, projectId);
  const pages = summaries.map((p) => ({
    id: p.id, projectId: p.projectId, name: p.name, themePresetId: p.themePresetId,
    sectionCount: p.sectionCount, version: p.version, updatedAt: p.updatedAt,
  }));
  return okJson({ count: pages.length, pages });
}

export async function handleGetPage(ctx: McpToolContext, pageId: string): Promise<CallToolResult> {
  const page = await getPageRepository({ admin: true }).getById(ctx.ownerId, pageId);
  if (!page) return pageNotFound(pageId);
  const sections = [...page.sections].sort((a, b) => a.order - b.order).map((s) => ({
    instanceId: s.instanceId, sectionTypeId: s.sectionTypeId,
    variantId: s.variantId, order: s.order, surface: s.surface, config: s.config,
  }));
  return okJson({
    id: page.id, projectId: page.projectId, name: page.name, description: page.description,
    version: page.version, compositionHash: page.compositionHash, theme: buildThemeSummary(page), sections,
  });
}

export async function handleGetSection(ctx: McpToolContext, pageId: string, instanceId: string): Promise<CallToolResult> {
  const page = await getPageRepository({ admin: true }).getById(ctx.ownerId, pageId);
  if (!page) return pageNotFound(pageId);
  const handoff = buildSectionHandoff(page, instanceId, sectionRegistry);
  if (!handoff) return errResult(createMcpError("SECTION_NOT_FOUND", `Section '${instanceId}' not found on page '${pageId}'.`, "Call get_page to inspect valid section instanceIds.", false));
  const { markdown, section: { sourceCode: _omit, ...lightSection }, ...rest } = handoff;
  const exportManifest = getSectionExportManifest(lightSection.sectionTypeId, lightSection.variantId);
  return { content: [{ type: "text", text: markdown }, { type: "text", text: JSON.stringify({ ...rest, section: { ...lightSection, exportManifest } }, null, 2) }] };
}
