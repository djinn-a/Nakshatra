import { z } from "zod";

export const blogCategoryTabSchema = z.object({ id: z.string().min(1), label: z.string().min(1) });

export const blogArticleItemSchema = z.object({
  id: z.string().min(1), categoryId: z.string().min(1), categoryLabel: z.string().min(1),
  title: z.string().min(1), description: z.string().min(1), readTime: z.string().min(1),
  publishedDate: z.string().min(1), imageSrc: z.string().min(1), imageAlt: z.string(),
  href: z.string().min(1), ctaLabel: z.string().min(1),
});

export const blogsConfigSchema = z.object({
  heading: z.string().min(1), allCategoriesLabel: z.string().min(1),
  categories: z.array(blogCategoryTabSchema).min(1).max(8), articles: z.array(blogArticleItemSchema).min(1).max(20),
  emptyStateMessage: z.string().min(1), clearFiltersLabel: z.string().min(1),
  detailHeroImageSrc: z.string().min(1).optional(), detailTitle: z.string().min(1).optional(),
  detailNewsletterHeading: z.string().min(1).optional(), detailNewsletterDescription: z.string().min(1).optional(),
  detailNewsletterButtonText: z.string().min(1).optional(),
});

export type BlogCategoryTabData = z.infer<typeof blogCategoryTabSchema>;
export type BlogArticleItemData = z.infer<typeof blogArticleItemSchema>;
export type BlogsConfig = z.infer<typeof blogsConfigSchema>;

export const BLOGS_DEFAULT_CONFIG: BlogsConfig = {
  heading: "Latest Insights & Trends",
  allCategoriesLabel: "All Articles",
  categories: [
    { id: "automation", label: "Automation" }, { id: "compliance", label: "Compliance" },
    { id: "sustainability", label: "Sustainability" }, { id: "manufacturing", label: "Manufacturing" },
  ],
  articles: [
    { id: "maximizing-efficiency-operations", categoryId: "automation", categoryLabel: "Automation", title: "Maximizing Efficiency in Operations", description: "Discover strategies to streamline industrial piping, irrigation deployment, and manufacturing productivity.", readTime: "6 min read", publishedDate: "10 May 2026", imageSrc: "/assets/images/green-institutional-campus.webp", imageAlt: "Maximizing Efficiency in Operations", href: "#maximizing-efficiency-operations", ctaLabel: "Read more" },
    { id: "industrial-compliance-standards", categoryId: "compliance", categoryLabel: "Compliance", title: "Industrial Compliance Standards", description: "Key quality benchmarks, pressure testing, and compliance standards for HDPE pipes and telecom ducts.", readTime: "6 min read", publishedDate: "10 May 2026", imageSrc: "/assets/images/scenic-foothills-highway.webp", imageAlt: "Industrial Compliance and Quality Standards", href: "#industrial-compliance-standards", ctaLabel: "Read more" },
    { id: "sustainable-polymer-engineering", categoryId: "sustainability", categoryLabel: "Sustainability", title: "Sustainable Polymer Engineering", description: "How high-grade virgin and recycled polymer granules support durable, resource-efficient manufacturing.", readTime: "6 min read", publishedDate: "10 May 2026", imageSrc: "/assets/images/river-valley-mist-dawn.webp", imageAlt: "Sustainable Polymer Engineering", href: "#sustainable-polymer-engineering", ctaLabel: "Read more" },
  ],
  emptyStateMessage: "No articles found matching your search criteria.",
  clearFiltersLabel: "Reset filters",
};
