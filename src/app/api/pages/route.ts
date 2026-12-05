import { NextRequest, NextResponse } from "next/server";
import { requireAuthUser } from "@/lib/auth";
import { getPageRepository } from "@/lib/db";
import { handleApiError } from "@/lib/http/api-response";
import { BadRequestError } from "@/lib/http/api-errors";
import { instantiatePreset, PAGE_PRESETS } from "@/lib/presets";
import { createPageInputSchema } from "@/lib/validation/page-schema";
import { sectionRegistry } from "@/sections";

export async function GET(req: NextRequest) {
  try {
    const user = await requireAuthUser();
    const projectId = req.nextUrl.searchParams.get("projectId") ?? undefined;
    const pages = await getPageRepository().listByOwner(user.id, projectId);
    return NextResponse.json({ pages });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await requireAuthUser();
    const body = (await req.json()) as Record<string, unknown>;
    let sections = body.sections;
    if (typeof body.presetId === "string" && !sections) {
      const preset = PAGE_PRESETS.find((p) => p.id === body.presetId);
      if (!preset) throw new BadRequestError(`Unknown presetId: ${body.presetId}`);
      const name = typeof body.name === "string" ? body.name : preset.name;
      sections = instantiatePreset(
        preset,
        name,
        (typeId) => (sectionRegistry.get(typeId)?.defaultConfig as Record<string, unknown>) ?? {},
        undefined,
        user.id,
      ).sections;
    }
    const input = createPageInputSchema.parse({ ...body, ownerId: user.id, sections });
    const page = await getPageRepository().create(input);
    return NextResponse.json({ page }, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
