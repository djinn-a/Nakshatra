import path from "node:path";
import type { AuthMode } from "@/types";

export interface SupabaseEnv {
  url: string;
  anonKey: string;
  serviceRoleKey: string | null;
}

/** Auto-selects Supabase when URL + Anon Key exist; fails closed in production. */
export function getRuntimeMode(): AuthMode {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (url && anon) return "supabase";
  if (process.env.NODE_ENV === "production") {
    throw new Error("Supabase env vars are required in production (NEXT_PUBLIC_SUPABASE_URL / ANON_KEY).");
  }
  return "local";
}

export function getSupabaseEnv(): SupabaseEnv {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !anonKey) {
    throw new Error("Supabase env vars are missing (NEXT_PUBLIC_SUPABASE_URL / ANON_KEY).");
  }
  return {
    url,
    anonKey,
    serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || null,
  };
}

export function getLocalDataDir(): string {
  const custom = process.env.NAKSHATRA_LOCAL_DIR?.trim();
  return custom ? path.resolve(custom) : path.resolve(process.cwd(), ".nakshatra");
}

/** Optional single-workspace owner UUID for non-production prototype deployments only. */
export function getPrototypeOwnerId(): string | null {
  if (process.env.NODE_ENV === "production") return null;
  return process.env.PROTOTYPE_OWNER_ID?.trim() || null;
}
