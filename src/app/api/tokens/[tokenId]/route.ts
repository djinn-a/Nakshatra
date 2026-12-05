import { NextRequest, NextResponse } from "next/server";
import { getAuthService, requireAuthUser } from "@/lib/auth";
import { handleApiError } from "@/lib/http/api-response";

type Ctx = { params: Promise<{ tokenId: string }> };

export async function DELETE(_req: NextRequest, ctx: Ctx) {
  try {
    const user = await requireAuthUser();
    const { tokenId } = await ctx.params;
    await getAuthService().revokeMcpToken(user.id, tokenId);
    return new NextResponse(null, { status: 204 });
  } catch (err) {
    return handleApiError(err);
  }
}
