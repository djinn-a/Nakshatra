import type { AuthMode, CreatedMcpToken, McpTokenRecord } from "@/types";

async function parseJson<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body?.message ?? body?.error?.message ?? `Request failed (${res.status})`);
  }
  return res.json() as Promise<T>;
}

export async function listTokensApi(): Promise<McpTokenRecord[]> {
  const data = await parseJson<{ tokens: McpTokenRecord[] }>(await fetch("/api/tokens", { cache: "no-store" }));
  return data.tokens;
}

export async function createTokenApi(label: string): Promise<CreatedMcpToken> {
  return parseJson<CreatedMcpToken>(
    await fetch("/api/tokens", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ label }),
    }),
  );
}

export async function revokeTokenApi(tokenId: string): Promise<void> {
  const res = await fetch(`/api/tokens/${encodeURIComponent(tokenId)}`, { method: "DELETE" });
  if (!res.ok) throw new Error(`Failed to revoke token (${res.status})`);
}

export async function getAuthModeApi(): Promise<AuthMode> {
  const data = await parseJson<{ mode?: AuthMode }>(await fetch("/api/auth/me", { cache: "no-store" }));
  return data.mode === "supabase" ? "supabase" : "local";
}
