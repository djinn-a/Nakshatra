export const MCP_READ_ONLY_TOOLS = [
  "list_projects",
  "list_pages",
  "get_page",
  "get_section",
  "get_page_handoff",
] as const;

export type McpToolName = (typeof MCP_READ_ONLY_TOOLS)[number];

export type McpErrorCode =
  | "UNAUTHORIZED"
  | "PAGE_NOT_FOUND"
  | "SECTION_NOT_FOUND"
  | "COMPOSITION_EMPTY"
  | "INVALID_INPUT"
  | "INTERNAL_ERROR";

export interface McpStructuredError {
  code: McpErrorCode;
  message: string;
  recoveryHint: string;
  retryable: boolean;
  requestId?: string;
}

export interface McpToolErrorResult {
  isError: true;
  content: [{ type: "text"; text: string }];
}
