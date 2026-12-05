// Single responsibility: Default HDPE Pipes copy, breadcrumbs, media & stats for PipeProductHero.

export interface PipeBreadcrumbItem {
  readonly label: string;
  readonly href?: string;
  readonly isCurrent?: boolean;
}

export interface PipeHeroStatsData {
  readonly thumbnailSrc: string;
  readonly thumbnailAlt: string;
  readonly statCount: string;
  readonly statLabel: string;
  readonly avatarInitials: readonly string[];
}

export const PIPE_HERO_DEFAULTS = {
  title: "HDPE Pipes",
  description:
    "Looking for an HDPE Pipe Manufacturer in India? We supply durable piping solutions for water supply, irrigation, industrial and infrastructure projects.",
  bannerImage: "/assets/images/scenic-foothills-highway.webp",
  mobileBannerImage: "/assets/images/aerial-green-meadow-plots.webp",
  bannerImageAlt: "HDPE Pipes",
  ctaText: "Request a Quote",
  ctaLink: "#contact",
  breadcrumbItems: [
    { label: "HOME", href: "#" },
    { label: "CATEGORY", href: "#category" },
    { label: "PIPES", href: "#pipes" },
    { label: "HDPE PIPES", isCurrent: true },
  ] as readonly PipeBreadcrumbItem[],
  statsBadge: {
    thumbnailSrc: "/assets/images/green-institutional-campus.webp",
    thumbnailAlt: "HDPE Pipes",
    statCount: "2K+",
    statLabel: "of happy clients and businesses",
    avatarInitials: ["RK", "AP", "SM", "VN"],
  } as PipeHeroStatsData,
} as const;
