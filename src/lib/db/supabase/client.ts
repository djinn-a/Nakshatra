import { createServerClient } from "@supabase/ssr";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { getPrototypeOwnerId, getSupabaseEnv } from "@/lib/env/runtime-mode";

/** Request-scoped Supabase server client using Next.js cookies (enforces RLS). */
export async function createSupabaseServerClient(): Promise<SupabaseClient> {
  const { url, anonKey } = getSupabaseEnv();
  const store = await cookies();
  return createServerClient(url, anonKey, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (items) => {
        try {
          for (const { name, value, options } of items) store.set(name, value, options);
        } catch {
          // Server Component read-only cookie context; middleware handles refresh.
        }
      },
    },
  });
}

/** Service-role client for token resolution & cleanup queue (bypasses RLS safely). */
export function createSupabaseAdminClient(): SupabaseClient {
  const { url, serviceRoleKey } = getSupabaseEnv();
  if (!serviceRoleKey) {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY is required for admin operations.");
  }
  return createClient(url, serviceRoleKey, { auth: { persistSession: false } });
}

/** Uses admin client for MCP/prototype no-login mode; SSR cookie client for multi-user auth. */
export async function createSupabaseDataClient(useAdmin = false): Promise<SupabaseClient> {
  return useAdmin || Boolean(getPrototypeOwnerId())
    ? createSupabaseAdminClient()
    : createSupabaseServerClient();
}
