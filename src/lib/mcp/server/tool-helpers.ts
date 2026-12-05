import { randomUUID } from "node:crypto";
import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import type { McpStructuredError } from "@/types";
import { createInternalMcpError, toMcpToolErrorResult } from "@/lib/mcp/mcp-errors";

export interface McpToolContext {
  ownerId: string;
  origin: string;
}

export function okJson(payload: unknown): CallToolResult {
  return { content: [{ type: "text", text: JSON.stringify(payload, null, 2) }] };
}

export function errResult(err: McpStructuredError): CallToolResult {
  return { ...toMcpToolErrorResult(err) };
}

export async function runSafeTool(fn: () => Promise<CallToolResult>): Promise<CallToolResult> {
  try {
    return await fn();
  } catch (err) {
    const requestId = randomUUID();
    console.error(`[MCP:${requestId}]`, err);
    return errResult(createInternalMcpError(requestId));
  }
}
