import type { AuthMode, AuthService, AuthUser, CreatedMcpToken, McpTokenRecord } from "@/types";
import { createSupabaseAdminClient, createSupabaseDataClient, createSupabaseServerClient } from "@/lib/db/supabase/client";
import { getPrototypeOwnerId } from "@/lib/env/runtime-mode";
import { generateRawMcpToken, hashMcpToken } from "./token-crypto";

interface TokenRow {
  id: string; owner_id: string; label: string; token_prefix: string;
  last_used_at: string | null; revoked_at: string | null; created_at: string;
}
const COLS = "id, owner_id, label, token_prefix, last_used_at, revoked_at, created_at";
const mapToken = (r: TokenRow): McpTokenRecord => ({
  id: r.id, ownerId: r.owner_id, label: r.label, tokenPrefix: r.token_prefix,
  lastUsedAt: r.last_used_at, revokedAt: r.revoked_at, createdAt: r.created_at,
});

export class SupabaseAuthService implements AuthService {
  getMode = (): AuthMode => "supabase";
  async getCurrentUser(): Promise<AuthUser | null> {
    const protoId = getPrototypeOwnerId();
    if (protoId) return { id: protoId, email: "prototype@nakshatra.studio", mode: "supabase" };
    const { data, error } = await (await createSupabaseServerClient()).auth.getUser();
    return error || !data.user ? null : { id: data.user.id, email: data.user.email ?? "", mode: "supabase" };
  }
  async createMcpToken(ownerId: string, label: string): Promise<CreatedMcpToken> {
    const { rawToken, tokenPrefix, tokenHash } = generateRawMcpToken();
    const { data, error } = await (await createSupabaseDataClient()).from("mcp_api_tokens")
      .insert({ owner_id: ownerId, label: label.trim(), token_prefix: tokenPrefix, token_hash: tokenHash })
      .select(COLS).single();
    if (error) throw new Error(error.message);
    return { record: mapToken(data as TokenRow), rawToken };
  }
  async listMcpTokens(ownerId: string): Promise<McpTokenRecord[]> {
    const { data, error } = await (await createSupabaseDataClient()).from("mcp_api_tokens")
      .select(COLS).eq("owner_id", ownerId).order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []).map((r) => mapToken(r as TokenRow));
  }
  async revokeMcpToken(ownerId: string, tokenId: string): Promise<void> {
    await (await createSupabaseDataClient()).from("mcp_api_tokens")
      .update({ revoked_at: new Date().toISOString() }).eq("id", tokenId).eq("owner_id", ownerId);
  }
  async resolveMcpToken(rawToken: string): Promise<string | null> {
    const admin = createSupabaseAdminClient();
    const { data } = await admin.from("mcp_api_tokens").select("id, owner_id")
      .eq("token_hash", hashMcpToken(rawToken)).is("revoked_at", null).maybeSingle();
    if (!data) return null;
    await admin.from("mcp_api_tokens").update({ last_used_at: new Date().toISOString() }).eq("id", data.id);
    return data.owner_id as string;
  }
}
