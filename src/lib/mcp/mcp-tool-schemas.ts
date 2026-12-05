import { z } from "zod";
import type { McpToolName } from "@/types";

const idSchema = z.string().trim().min(1).max(128);

export const mcpToolSchemas = {
  list_projects: z.object({}).strict(),
  list_pages: z.object({ projectId: idSchema.optional() }).strict(),
  get_page: z.object({ pageId: idSchema }).strict(),
  get_section: z.object({ pageId: idSchema, instanceId: idSchema }).strict(),
  get_page_handoff: z.object({ pageId: idSchema }).strict(),
} as const satisfies Record<McpToolName, z.ZodTypeAny>;

export interface McpToolMeta {
  name: McpToolName;
  description: string;
  readOnlyHint: true;
}

export const MCP_TOOL_CATALOG: readonly McpToolMeta[] = [
  { name: "list_projects", description: "List all projects owned by the authenticated token.", readOnlyHint: true },
  { name: "list_pages", description: "List pages owned by the token (optionally filtered by projectId).", readOnlyHint: true },
  { name: "get_page", description: "Fetch lightweight page structure, theme tokens, section order, variants, and configs.", readOnlyHint: true },
  { name: "get_section", description: "Fetch a single section's exact TSX + Tailwind source code, theme CSS, active config, and spec.", readOnlyHint: true },
  { name: "get_page_handoff", description: "Fetch complete full-page Code-First handoff: exact TSX + Tailwind + Theme CSS + Reproduction Prompt.", readOnlyHint: true },
];
