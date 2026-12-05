import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAuthUser } from "@/lib/auth";
import { getPageRepository } from "@/lib/db";
import { NotFoundError } from "@/lib/http/api-errors";
import { handleApiError } from "@/lib/http/api-response";

const duplicateSchema = z.object({ name: z.string().trim().min(1).max(120).optional() });
type Ctx = { params: Promise<{ pageId: string }> };

export async function POST(req: NextRequest, ctx: Ctx) {
  try {
    const user = await requireAuthUser();
    const { pageId } = await ctx.params;
    const raw = await req.json().catch(() => ({}));
    const { name } = duplicateSchema.parse(raw);
    const repo = getPageRepository();
    const resolvedName = name ?? (await (async () => {
      const src = await repo.getById(user.id, pageId);
      if (!src) throw new NotFoundError("Page not found");
      return `${src.name} (Copy)`;
    })());
    const page = await repo.duplicate(user.id, pageId, resolvedName);
    return NextResponse.json({ page }, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
