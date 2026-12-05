import type {
  McpErrorCode,
  McpStructuredError,
  McpToolErrorResult,
} from "@/types";

export const MCP_HTTP_HEADERS = {
  "Cache-Control": "no-store",
  "Content-Type": "application/json",
} as const;

export const MCP_ALLOWED_METHODS = "POST, OPTIONS" as const;

export function createMcpError(
  code: McpErrorCode,
  message: string,
  recoveryHint: string,
  retryable: boolean,
  requestId?: string,
): McpStructuredError {
  return {
    code,
    message,
    recoveryHint,
    retryable,
    ...(requestId ? { requestId } : {}),
  };
}

/** Converts a domain error to MCP tool isError:true payload (never leaks stack traces). */
export function toMcpToolErrorResult(err: McpStructuredError): McpToolErrorResult {
  return {
    isError: true,
    content: [{ type: "text", text: JSON.stringify(err) }],
  };
}

export function createInternalMcpError(requestId: string): McpStructuredError {
  return createMcpError(
    "INTERNAL_ERROR",
    "Unexpected server error while handling MCP tool call.",
    "Retry the tool call. If it persists, check server logs with requestId.",
    true,
    requestId,
  );
}
