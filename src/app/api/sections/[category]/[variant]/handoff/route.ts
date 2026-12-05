import { NextResponse } from "next/server";
import type { SectionCategory } from "@/types";
import { handleApiError } from "@/lib/http/api-response";
import { getLibraryVariant } from "@/lib/library/build-catalog";
import { buildVariantHandoff } from "@/lib/library/build-variant-handoff";
import { surfaceVariantSchema, themePresetIdSchema } from "@/lib/validation/page-schema";
import { getSectionSourceFiles, SHARED_FONTS_SOURCE } from "@/sections/section-source-meta";

interface RouteContext {
  params: Promise<{ category: string; variant: string }>;
}

export async function GET(req: Request, { params }: RouteContext) {
  try {
    const { category, variant } = await params;
    const entry = getLibraryVariant(category as SectionCategory, variant);
    if (!entry) return NextResponse.json({ code: "NOT_FOUND", message: "Variant not found" }, { status: 404 });

    const url = new URL(req.url);
    const theme = themePresetIdSchema.parse(url.searchParams.get("theme") ?? "midnight-dark");
    const surface = surfaceVariantSchema.parse(url.searchParams.get("surface") ?? "inherit");
    const handoff = buildVariantHandoff(entry, theme, surface);
    const files = [
      { path: "Usage.tsx", content: handoff.usageJsx },
      ...getSectionSourceFiles(entry.category, entry.variantId).map((f) => ({ path: f.path, content: f.content })),
      { path: "lib/fonts.ts", content: SHARED_FONTS_SOURCE },
    ];
    return NextResponse.json(
      { exportName: handoff.exportName, usageJsx: handoff.usageJsx, markdown: handoff.markdown, files },
      { headers: { "Cache-Control": "public, max-age=300, stale-while-revalidate=3600" } },
    );
  } catch (err) {
    return handleApiError(err);
  }
}
