// Single responsibility: Article blocks 1–3 for blog-article-toc.
import type { BlogTocBlock } from "./blog-toc-types";

export const ARTICLE_BLOCKS_A: BlogTocBlock[] = [
  {
    id: "sec-1",
    tocLabel: "Security creates the most positive impact",
    heading: "Security creates the most positive impact when embedded at the earliest stages of architecture planning preceding digital architecture.",
    paragraphs: [
      "In this article we discuss this need for a resilient layout and structure and the cons of not adapting a structured security strategy. Let us dive in.",
    ],
  },
  {
    id: "sec-2",
    heading: "The building blocks of Security Architecture",
    paragraphs: [
      "Security Architecture is a multi-layered network of tools and functions that make a system resilient and comply with IT governance and compliance.",
    ],
  },
  {
    id: "sec-3",
    tocLabel: "Checkpoints across security layers",
    heading: "A robust security architecture comprises these checkpoints as the layers.",
    labeledItems: [
      { id: "layer-1", label: "Network Layer :", description: "Firewalls, Virtual Private Networks (VPNs), and network segmentation" },
      { id: "layer-2", label: "Endpoint / Host Layer:", description: "Laptops, smartphones, and cloud servers. Protected by antivirus, patching, and device management tools." },
      { id: "layer-3", label: "Application Layer :", description: "Web apps, mobile apps, and APIs" },
      { id: "layer-4", label: "Data Layer :", description: "Encrypted databases, secure backups, and data classification rules." },
    ],
  },
];
