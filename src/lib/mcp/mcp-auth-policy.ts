import type { AuthMode } from "@/types";

/** Matches Phase 0.2 locked tokens: nk_live_<hex/alnum> or nk_local_dev. */
const TOKEN_PATTERN = /^(nk_live_[A-Za-z0-9_-]{16,}|nk_local_dev)$/;

export function parseBearerToken(authHeader: string | null): string | null {
  if (!authHeader) return null;
  const match = authHeader.trim().match(/^Bearer\s+(\S+)$/i);
  if (!match) return null;
  const token = match[1];
  return TOKEN_PATTERN.test(token) ? token : null;
}

export interface LocalBypassEnv {
  authMode: AuthMode;
  nodeEnv: string | undefined;
  allowUnauthenticated: string | undefined;
}

/** Strictly allows headerless MCP ONLY in non-production local mode with explicit opt-in. */
export function canAllowUnauthenticatedLocal(env: LocalBypassEnv): boolean {
  return (
    env.authMode === "local" &&
    env.nodeEnv !== "production" &&
    env.allowUnauthenticated === "true"
  );
}

export function buildMcpCorsHeaders(
  allowedOriginsEnv?: string,
  requestOrigin?: string | null,
): Record<string, string> {
  const base: Record<string, string> = {
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Authorization, Content-Type, Accept",
    "Cache-Control": "no-store",
    Vary: "Origin",
  };
  const allowlist = (allowedOriginsEnv ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  if (allowlist.length === 0) {
    if (process.env.NODE_ENV !== "production") base["Access-Control-Allow-Origin"] = "*";
    return base;
  }
  if (requestOrigin && allowlist.includes(requestOrigin)) {
    base["Access-Control-Allow-Origin"] = requestOrigin;
  }
  return base;
}
