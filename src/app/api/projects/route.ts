import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAuthUser } from "@/lib/auth";
import { getProjectRepository } from "@/lib/db";
import { handleApiError } from "@/lib/http/api-response";

const createSchema = z.object({
  name: z.string().trim().min(1).max(120),
  description: z.string().trim().max(500).optional(),
});

export async function GET() {
  try {
    const user = await requireAuthUser();
    const projects = await getProjectRepository().listByOwner(user.id);
    return NextResponse.json({ projects });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const [user, body] = await Promise.all([requireAuthUser(), req.json()]);
    const parsed = createSchema.parse(body);
    const project = await getProjectRepository().create({ ownerId: user.id, ...parsed });
    return NextResponse.json({ project }, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
