import type { AuthUser } from "@/types";
import { UnauthorizedError } from "@/lib/http/api-errors";
import { getAuthService } from "./index";

/** Server-side API route guard; auto-resolves local-dev-user in Local mode. */
export async function requireAuthUser(): Promise<AuthUser> {
  const user = await getAuthService().getCurrentUser();
  if (!user) throw new UnauthorizedError("Authentication required");
  return user;
}
