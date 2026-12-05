import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAuthUser } from "@/lib/auth";
import { getPageRepository } from "@/lib/db";
import {
  buildHandoffChunks, buildMcpPointerPrompt, buildPageHandoff, buildSectionHandoff,
  buildSingleSectionSnippet, renderFoundationMarkdown,
} from "@/lib/handoff";
import { NotFoundError } from "@/lib/http/api-errors";
import { handleApiError } from "@/lib/http/api-response";
import { pageSectionInstanceSchema, themePresetIdSchema } from "@/lib/validation/page-schema";
import { sectionRegistry } from "@/sections";

const bodySchema = z.object({
  target: z.discriminatedUnion("kind", [
    z.object({ kind: z.literal("page") }),
    z.object({ kind: z.literal("section"), instanceId: z.string().min(1) }),
  ]),
  themeMode: z.enum(["adaptive", "light", "dark"]).default("adaptive"),
  page: z.object({
    name: z.string().trim().min(1).max(120), description: z.string().max(500).default(""),
    themePresetId: themePresetIdSchema, sections: z.array(pageSectionInstanceSchema).max(50),
  }).optional(),
});

export async function POST(req: Request, ctx: { params: Promise<{ pageId: string }> }) {
  try {
    const user = await requireAuthUser();
    const saved = await getPageRepository().getById(user.id, (await ctx.params).pageId);
    if (!saved) throw new NotFoundError("Page not found");
    const { target, themeMode, page: draft } = bodySchema.parse(await req.json());
    const page = draft ? { ...saved, ...draft } : saved;
    if (page.sections.length === 0) return NextResponse.json({ data: null });
    const pkg = target.kind === "page"
      ? buildPageHandoff(page, sectionRegistry, { themeMode })
      : buildSectionHandoff(page, target.instanceId, sectionRegistry, { themeMode });
    if (!pkg) return NextResponse.json({ data: null });
    const sections = "sections" in pkg ? pkg.sections : [pkg.section];
    const themeCss = "codeBundle" in pkg ? pkg.codeBundle.themeCss : pkg.themeCss;
    const codeBundle = "codeBundle" in pkg ? pkg.codeBundle : { themeCss, pageTsx: buildSingleSectionSnippet(page, pkg.section, themeMode) };
    const foundation = renderFoundationMarkdown({ title: page.name, pageId: page.id, themeMode, theme: pkg.theme, themeCss, codeBundle, sections, missingInfo: pkg.missingInfo });
    const chunks = buildHandoffChunks(foundation, sections, pkg.missingInfo);
    const mcpPrompt = buildMcpPointerPrompt(page, themeMode, target.kind === "section" ? target.instanceId : undefined);
    return NextResponse.json({ data: { markdown: pkg.markdown, chunks, mcpPrompt } });
  } catch (err) { return handleApiError(err); }
}
