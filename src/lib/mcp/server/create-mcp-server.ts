import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import { createMcpError } from "@/lib/mcp/mcp-errors";
import { MCP_TOOL_CATALOG, mcpToolSchemas } from "@/lib/mcp/mcp-tool-schemas";
import type { McpToolName } from "@/types";
import { errResult, runSafeTool, type McpToolContext } from "./tool-helpers";
import { handleGetPageHandoff } from "./tools-handoff";
import { handleGetPage, handleGetSection, handleListPages, handleListProjects } from "./tools-pages";

const READ_ONLY_ANNOTATIONS = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
} as const;

function descOf(name: McpToolName): string {
  return MCP_TOOL_CATALOG.find((t) => t.name === name)?.description ?? name;
}

function invalidInput(message: string): CallToolResult {
  return errResult(createMcpError("INVALID_INPUT", message, "Check tool parameter names and types.", false));
}

export function createNakshatraMcpServer(ctx: McpToolContext): McpServer {
  const server = new McpServer({ name: "nakshatra-studio", version: "0.2.0" });

  const reg = <K extends McpToolName>(name: K, fn: (input: ReturnType<(typeof mcpToolSchemas)[K]["parse"]>) => Promise<CallToolResult>) => {
    const schema = mcpToolSchemas[name];
    server.registerTool(name, { description: descOf(name), inputSchema: schema.shape, annotations: READ_ONLY_ANNOTATIONS }, async (raw: unknown) =>
      runSafeTool(async () => {
        const parsed = schema.safeParse(raw ?? {});
        if (!parsed.success) return invalidInput(parsed.error.issues.map((i) => i.message).join("; "));
        return fn(parsed.data as ReturnType<(typeof mcpToolSchemas)[K]["parse"]>);
      }),
    );
  };

  reg("list_projects", () => handleListProjects(ctx));
  reg("list_pages", (i) => handleListPages(ctx, i.projectId));
  reg("get_page", (i) => handleGetPage(ctx, i.pageId));
  reg("get_section", (i) => handleGetSection(ctx, i.pageId, i.instanceId));
  reg("get_page_handoff", (i) => handleGetPageHandoff(ctx, i.pageId));
  return server;
}
