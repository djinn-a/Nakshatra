import { NextResponse } from "next/server";
import { getAuthService } from "@/lib/auth";
import { handleApiError } from "@/lib/http/api-response";

export async function GET() {
  try {
    const auth = getAuthService();
    const user = await auth.getCurrentUser();
    return NextResponse.json({ user, mode: auth.getMode() });
  } catch (err) {
    return handleApiError(err);
  }
}
