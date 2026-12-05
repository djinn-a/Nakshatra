import type { ComponentType } from "react";
import type { SectionRendererProps } from "@/types";
import type { BlogsConfig } from "./schema";
import { BlogArticleToc } from "./variants/blog-article-toc";
import { BlogDetailArticle } from "./variants/blog-detail-article";
import { BlogInsights } from "./variants/blog-insights";
import { ContentInsightsBlogs } from "./variants/content-insights";
import { OverlayInsightsGridBlogs } from "./variants/overlay-insights-grid";
import { StaggeredNarrativeGridBlogs } from "./variants/staggered-narrative-grid";

const BLOGS_VARIANTS: Record<string, ComponentType<SectionRendererProps<BlogsConfig>>> = {
  "blog-insights": BlogInsights,
  "blog-detail-article": BlogDetailArticle,
  "overlay-insights-grid": OverlayInsightsGridBlogs,
  "blog-article-toc": BlogArticleToc,
  "content-insights": ContentInsightsBlogs,
  "staggered-narrative-grid": StaggeredNarrativeGridBlogs,
};

export function BlogsView(props: SectionRendererProps<BlogsConfig>) {
  const Variant = BLOGS_VARIANTS[props.variantId] ?? BlogInsights;
  return <Variant {...props} />;
}
