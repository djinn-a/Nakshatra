import type { SectionSpec, SpecResolveContext } from "@/types";
import type { BlogsConfig } from "./schema";
import { resolveBlogArticleTocSpec } from "./variants/blog-article-toc/constants/blog-toc-spec";
import { resolveBlogDetailSpec } from "./variants/blog-detail-article/constants/blog-detail-spec";
import { resolveBlogInsightsSpec } from "./variants/blog-insights/constants/blog-insights-spec";

export function resolveBlogsSpec(ctx: SpecResolveContext<BlogsConfig>): SectionSpec {
  if (ctx.variantId === "blog-article-toc") {
    return resolveBlogArticleTocSpec(ctx);
  }
  if (ctx.variantId === "blog-detail-article") {
    return resolveBlogDetailSpec(ctx);
  }
  return resolveBlogInsightsSpec(ctx);
}
