import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAuthUser } from "@/lib/auth";
import { getPageRepository } from "@/lib/db";
import { handleApiError } from "@/lib/http/api-response";
import { NotFoundError } from "@/lib/http/api-errors";
import { savePageInputSchema } from "@/lib/validation/page-schema";

const renameSchema = z.object({ name: z.string().trim().min(1).max(120) });
type Ctx = { params: Promise<{ pageId: string }> };

export async function GET(_req: NextRequest, ctx: Ctx) {
  try {
    const [user, { pageId }] = await Promise.all([requireAuthUser(), ctx.params]);
    const page = await getPageRepository().getById(user.id, pageId);
    if (!page) throw new NotFoundError(`Page not found: ${pageId}`);
    return NextResponse.json({ page });
  } catch (err) { return handleApiError(err); }
}

export async function PUT(req: NextRequest, ctx: Ctx) {
  try {
    const [user, { pageId }, body] = await Promise.all([requireAuthUser(), ctx.params, req.json()]);
    const input = savePageInputSchema.parse({ ...body, pageId, ownerId: user.id });
    return NextResponse.json({ page: await getPageRepository().saveWithLock(input) });
  } catch (err) { return handleApiError(err); }
}

export async function PATCH(req: NextRequest, ctx: Ctx) {
  try {
    const [user, { pageId }, body] = await Promise.all([requireAuthUser(), ctx.params, req.json()]);
    const { name } = renameSchema.parse(body);
    return NextResponse.json({ page: await getPageRepository().rename(user.id, pageId, name) });
  } catch (err) { return handleApiError(err); }
}

export async function DELETE(_req: NextRequest, ctx: Ctx) {
  try {
    const [user, { pageId }] = await Promise.all([requireAuthUser(), ctx.params]);
    await getPageRepository().delete(user.id, pageId);
    return new NextResponse(null, { status: 204 });
  } catch (err) { return handleApiError(err); }
}
