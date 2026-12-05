import { defineSection } from "@/lib/registry";
import { BLOGS_FIELDS } from "./fields";
import { BLOGS_DEFAULT_CONFIG, blogsConfigSchema } from "./schema";
import { resolveBlogsSpec } from "./spec";

export const blogsSection = defineSection({
  id: "blogs",
  name: "Blogs",
  category: "blogs",
  description: "Interactive article directory with WAI-ARIA category tabs, live cross-section search filtering, mobile snap carousel, and desktop editorial list.",
  variants: [
    {
      id: "blog-insights",
      label: "Blog Insights",
      layoutSummary: "Filterable category tabs + mobile horizontal snap carousel with prev/next controls transitioning to a bordered vertical editorial list on md+",
    },
    {
      id: "blog-detail-article",
      label: "Blog Detail Article",
      layoutSummary: "Full-bleed to rounded hero banner + breadcrumb + H1 + 5 rich editorial block types + mid-article interactive newsletter card",
    },
    {
      id: "overlay-insights-grid",
      label: "Overlay Insights Grid",
      layoutSummary: "Mobile scroll-snap carousel with dot/arrow controls expanding to a 2-col/4-col 400px image overlay card grid",
    },
    {
      id: "blog-article-toc",
      label: "Blog Article with TOC",
      layoutSummary: "Soft-gradient hero header + banner + responsive accordion/sticky scroll-spy TOC + 8-block rail with comparison table, newsletter & media callout",
    },
    {
      id: "content-insights",
      label: "Content Insights",
      layoutSummary: "Featured split insight card + interactive Explore-by-Topic pill bar with stable card reordering & mobile snap carousel + 2/4-col desktop grid",
    },
    { id: "staggered-narrative-grid", label: "Staggered Narrative Grid", layoutSummary: "Editorial header with pill CTA above a 4-card alternating tall/short grid & 2-col staggered mobile masonry" },
  ],
  fields: BLOGS_FIELDS,
  configSchema: blogsConfigSchema,
  defaultConfig: BLOGS_DEFAULT_CONFIG,
  resolveSpec: resolveBlogsSpec,
});
