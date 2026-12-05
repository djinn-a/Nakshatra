import { NextRequest, NextResponse } from "next/server";
import { getAuthService, requireAuthUser } from "@/lib/auth";
import { handleApiError } from "@/lib/http/api-response";
import { createMcpTokenInputSchema } from "@/lib/validation/auth-schema";

export async function GET() {
  try {
    const user = await requireAuthUser();
    const tokens = await getAuthService().listMcpTokens(user.id);
    return NextResponse.json({ tokens });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await requireAuthUser();
    const { label } = createMcpTokenInputSchema.parse(await req.json());
    const created = await getAuthService().createMcpToken(user.id, label);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
