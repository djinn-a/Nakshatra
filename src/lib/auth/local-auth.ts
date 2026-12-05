import { randomUUID } from "node:crypto";
import type { AuthMode, AuthService, AuthUser, CreatedMcpToken, McpTokenRecord } from "@/types";
import { mutateLocalDb, readLocalDb } from "@/lib/db/local/local-store";
import { generateRawMcpToken, hashMcpToken, LOCAL_DEV_TOKEN_DEFAULT, LOCAL_DEV_USER_ID, safeTokenEqual } from "./token-crypto";

const stripHash = ({ tokenHash, ...record }: McpTokenRecord & { tokenHash: string }): McpTokenRecord => { void tokenHash; return record; };

export class LocalAuthService implements AuthService {
  getMode = (): AuthMode => "local";
  getCurrentUser = async (): Promise<AuthUser | null> => ({
    id: LOCAL_DEV_USER_ID, email: "local@nakshatra.dev", mode: "local",
  });

  async createMcpToken(ownerId: string, label: string): Promise<CreatedMcpToken> {
    const { rawToken, tokenPrefix, tokenHash } = generateRawMcpToken();
    const stored = {
      id: randomUUID(), ownerId, label: label.trim(), tokenPrefix, tokenHash,
      lastUsedAt: null, revokedAt: null, createdAt: new Date().toISOString(),
    };
    await mutateLocalDb((db) => { db.mcpTokens.push(stored); });
    return { record: stripHash(stored), rawToken };
  }

  async listMcpTokens(ownerId: string): Promise<McpTokenRecord[]> {
    return (await readLocalDb()).mcpTokens.filter((t) => t.ownerId === ownerId).map(stripHash);
  }

  async revokeMcpToken(ownerId: string, tokenId: string): Promise<void> {
    await mutateLocalDb((db) => {
      const token = db.mcpTokens.find((t) => t.id === tokenId && t.ownerId === ownerId);
      if (token && !token.revokedAt) token.revokedAt = new Date().toISOString();
    });
  }

  async resolveMcpToken(rawToken: string): Promise<string | null> {
    if (process.env.NODE_ENV !== "production") {
      const devToken = process.env.LOCAL_MCP_TOKEN?.trim() || LOCAL_DEV_TOKEN_DEFAULT;
      if (safeTokenEqual(rawToken, devToken)) return LOCAL_DEV_USER_ID;
    }
    const hash = hashMcpToken(rawToken);
    let resolvedOwner: string | null = null;
    await mutateLocalDb((db) => {
      const match = db.mcpTokens.find((t) => !t.revokedAt && safeTokenEqual(t.tokenHash, hash));
      if (match) { match.lastUsedAt = new Date().toISOString(); resolvedOwner = match.ownerId; }
    });
    return resolvedOwner;
  }
}
