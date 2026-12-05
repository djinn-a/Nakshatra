import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAuthUser } from "@/lib/auth";
import { getProjectRepository } from "@/lib/db";
import { NotFoundError } from "@/lib/http/api-errors";
import { handleApiError } from "@/lib/http/api-response";

const renameSchema = z.object({ name: z.string().trim().min(1).max(120) });
type Ctx = { params: Promise<{ projectId: string }> };

export async function GET(_req: NextRequest, ctx: Ctx) {
  try {
    const [user, { projectId }] = await Promise.all([requireAuthUser(), ctx.params]);
    const project = await getProjectRepository().getById(user.id, projectId);
    if (!project) throw new NotFoundError(`Project not found: ${projectId}`);
    return NextResponse.json({ project });
  } catch (err) { return handleApiError(err); }
}

export async function PATCH(req: NextRequest, ctx: Ctx) {
  try {
    const [user, { projectId }, body] = await Promise.all([requireAuthUser(), ctx.params, req.json()]);
    const { name } = renameSchema.parse(body);
    return NextResponse.json({ project: await getProjectRepository().rename(user.id, projectId, name) });
  } catch (err) { return handleApiError(err); }
}

export async function DELETE(_req: NextRequest, ctx: Ctx) {
  try {
    const [user, { projectId }] = await Promise.all([requireAuthUser(), ctx.params]);
    await getProjectRepository().delete(user.id, projectId);
    return new NextResponse(null, { status: 204 });
  } catch (err) { return handleApiError(err); }
}
