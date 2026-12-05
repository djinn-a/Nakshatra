import type { AuthService } from "@/types";
import { getRuntimeMode } from "@/lib/env/runtime-mode";
import { LocalAuthService } from "./local-auth";
import { SupabaseAuthService } from "./supabase-auth";

export { requireAuthUser } from "./require-auth";

export function getAuthService(): AuthService {
  return getRuntimeMode() === "supabase"
    ? new SupabaseAuthService()
    : new LocalAuthService();
}
