import { NextResponse } from "next/server";
import { requireAuthUser } from "@/lib/auth";
import { getTemplateRepository } from "@/lib/db";
import { handleApiError } from "@/lib/http/api-response";

export async function DELETE(_req: Request, ctx: { params: Promise<{ templateId: string }> }) {
  try {
    const user = await requireAuthUser();
    const { templateId } = await ctx.params;
    await getTemplateRepository().delete(user.id, templateId);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err);
  }
}
