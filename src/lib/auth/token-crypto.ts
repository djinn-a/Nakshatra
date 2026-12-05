import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

export const LIVE_TOKEN_PREFIX = "nk_live_";
export const LOCAL_DEV_USER_ID = "local-dev-user";
export const LOCAL_DEV_TOKEN_DEFAULT = "nk_local_dev";

export function safeTokenEqual(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

export function generateRawMcpToken(): { rawToken: string; tokenPrefix: string; tokenHash: string } {
  const secret = randomBytes(24).toString("hex");
  const rawToken = `${LIVE_TOKEN_PREFIX}${secret}`;
  return {
    rawToken,
    tokenPrefix: rawToken.slice(0, 12),
    tokenHash: hashMcpToken(rawToken),
  };
}

export function hashMcpToken(rawToken: string): string {
  return createHash("sha256").update(rawToken).digest("hex");
}
