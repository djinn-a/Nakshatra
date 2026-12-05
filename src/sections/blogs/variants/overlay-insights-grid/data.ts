export interface OverlayInsightItem {
  id: string;
  tag: string;
  type: string;
  date: string;
  title: string;
  image: string;
  readMoreUrl: string;
}

export const OVERLAY_INSIGHTS_DATA = {
  eyebrow: "LATEST INSIGHTS",
  title: "Perspectives from the\narchitecture floor",
  insights: [
    { id: "ins-1", tag: "Cloud", type: "Article", date: "Oct 2026", title: "Designing multi-region failover without tripling your cloud spend", image: "/assets/images/evergreen-glass-retreat.webp", readMoreUrl: "#insights" },
    { id: "ins-2", tag: "Security", type: "Brief", date: "Sep 2026", title: "Zero-trust identity boundaries for distributed platform teams", image: "/assets/images/alpine-ridge-sunrise.webp", readMoreUrl: "#insights" },
    { id: "ins-3", tag: "AI Ops", type: "Guide", date: "Aug 2026", title: "Deterministic evaluation pipelines for enterprise agent workflows", image: "/assets/images/minimalist-courtyard-home.webp", readMoreUrl: "#insights" },
    { id: "ins-4", tag: "Data", type: "Case Study", date: "Jul 2026", title: "Unifying real-time telemetry across global edge deployments", image: "/assets/images/sunlit-forest-estate.webp", readMoreUrl: "#insights" },
  ] as OverlayInsightItem[],
};
