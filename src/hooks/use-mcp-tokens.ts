"use client";

import { useEffect, useState } from "react";
import type { AuthMode, McpTokenRecord } from "@/types";
import { createTokenApi, getAuthModeApi, listTokensApi, revokeTokenApi } from "@/lib/client/tokens-api";

export function useMcpTokens(open: boolean) {
  const [tokens, setTokens] = useState<McpTokenRecord[]>([]);
  const [authMode, setAuthMode] = useState<AuthMode>("local");
  const [createdRawToken, setCreatedRawToken] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    void Promise.all([listTokensApi(), getAuthModeApi()])
      .then(([list, mode]) => { setTokens(list); setAuthMode(mode); })
      .catch((e: Error) => setError(e.message));
  }, [open]);

  const run = async (fn: () => Promise<void>, fallback: string) => {
    setBusy(true); setError(null);
    try { await fn(); } catch (e) { setError(e instanceof Error ? e.message : fallback); } finally { setBusy(false); }
  };

  const create = (label: string) => run(async () => {
    const res = await createTokenApi(label);
    setCreatedRawToken(res.rawToken);
    setTokens((prev) => [res.record, ...prev]);
  }, "Failed to create token");

  const revoke = (tokenId: string) => run(async () => {
    await revokeTokenApi(tokenId);
    setTokens((prev) => prev.map((t) => (t.id === tokenId ? { ...t, revokedAt: new Date().toISOString() } : t)));
  }, "Failed to revoke token");

  return { tokens, authMode, createdRawToken, busy, error, create, revoke };
}
