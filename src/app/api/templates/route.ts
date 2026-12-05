import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAuthUser } from "@/lib/auth";
import { getTemplateRepository } from "@/lib/db";
import { handleApiError } from "@/lib/http/api-response";
import { sectionCategorySchema, surfaceVariantSchema, themePresetIdSchema } from "@/lib/validation/page-schema";

const createBodySchema = z.object({
  name: z.string().trim().min(1).max(120),
  description: z.string().trim().max(500).optional(),
  themePresetId: themePresetIdSchema.default("midnight-dark"),
  items: z.array(z.object({
    sectionTypeId: sectionCategorySchema,
    variantId: z.string().min(1),
    surface: surfaceVariantSchema.optional(),
  })).min(1).max(50),
});

export async function GET() {
  try {
    const user = await requireAuthUser();
    const templates = await getTemplateRepository().listByOwner(user.id);
    return NextResponse.json({ templates });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: Request) {
  try {
    const user = await requireAuthUser();
    const body = createBodySchema.parse(await req.json());
    const template = await getTemplateRepository().create({ ownerId: user.id, ...body });
    return NextResponse.json({ template }, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
