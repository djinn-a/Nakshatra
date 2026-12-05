import { getAuthService } from "@/lib/auth";
import { LOCAL_DEV_USER_ID } from "@/lib/auth/token-crypto";
import { canAllowUnauthenticatedLocal, parseBearerToken } from "@/lib/mcp/mcp-auth-policy";
import { createMcpError } from "@/lib/mcp/mcp-errors";
import type { McpStructuredError } from "@/types";

export type McpAuthResult =
  | { ok: true; ownerId: string }
  | { ok: false; error: McpStructuredError };

export async function authenticateMcpRequest(req: Request): Promise<McpAuthResult> {
  const authService = getAuthService();
  const header = req.headers.get("authorization");

  if (!header) {
    const bypass = canAllowUnauthenticatedLocal({
      authMode: authService.getMode(),
      nodeEnv: process.env.NODE_ENV,
      allowUnauthenticated: process.env.LOCAL_MCP_ALLOW_UNAUTHENTICATED,
    });
    if (bypass) return { ok: true, ownerId: LOCAL_DEV_USER_ID };
    return {
      ok: false,
      error: createMcpError(
        "UNAUTHORIZED",
        "Missing Authorization Bearer token.",
        "Pass header 'Authorization: Bearer nk_live_...' (or 'Bearer nk_local_dev' in local mode).",
        false,
      ),
    };
  }

  const rawToken = parseBearerToken(header);
  const ownerId = rawToken ? await authService.resolveMcpToken(rawToken) : null;
  if (!ownerId) {
    return {
      ok: false,
      error: createMcpError(
        "UNAUTHORIZED",
        "Invalid or revoked MCP Bearer token.",
        "Generate a new token in NakshatraStudio -> Connect MCP.",
        false,
      ),
    };
  }
  return { ok: true, ownerId };
}
