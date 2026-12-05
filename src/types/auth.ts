export type AuthMode = "supabase" | "local";

export interface AuthUser {
  id: string;
  email: string;
  mode: AuthMode;
}

export interface McpTokenRecord {
  id: string;
  ownerId: string;
  label: string;
  tokenPrefix: string;
  lastUsedAt: string | null;
  revokedAt: string | null;
  createdAt: string;
}

export interface CreatedMcpToken {
  record: McpTokenRecord;
  /** Plaintext Bearer token — shown once on creation, never persisted. */
  rawToken: string;
}

export interface AuthService {
  getMode(): AuthMode;
  getCurrentUser(): Promise<AuthUser | null>;
  createMcpToken(ownerId: string, label: string): Promise<CreatedMcpToken>;
  listMcpTokens(ownerId: string): Promise<McpTokenRecord[]>;
  revokeMcpToken(ownerId: string, tokenId: string): Promise<void>;
  /** Resolves a Bearer token (via SHA-256 hash) to its owning user ID. */
  resolveMcpToken(rawToken: string): Promise<string | null>;
}
