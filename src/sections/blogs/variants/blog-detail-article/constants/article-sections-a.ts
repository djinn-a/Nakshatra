// Single responsibility: Topic sections 1-3 of the default BlogDetailArticle payload.
import type { BlogArticleTopicSection } from "./blog-detail-types";

export const ARTICLE_SECTIONS_PART_A: readonly BlogArticleTopicSection[] = [
  {
    id: "security-architecture-building-blocks",
    heading: "The building blocks of Security Architecture",
    blocks: [
      {
        type: "paragraph",
        text: "Security Architecture is a multi-layered network of tools and functions that make a system resilient and comply with IT governance and compliance.",
      },
    ],
  },
  {
    id: "robust-security-architecture-layers",
    heading: "A robust security architecture comprises these checkpoints as the layers.",
    blocks: [
      {
        type: "definition-list",
        items: [
          { label: "Network Layer :", description: "Firewalls, Virtual Private Networks (VPNs), and network segmentation" },
          { label: "Endpoint / Host Layer:", description: "Laptops, smartphones, and cloud servers. Protected by antivirus, patching, and device management tools." },
          { label: "Application Layer :", description: "Web apps, mobile apps, and APIs" },
          { label: "Data Layer :", description: "Encrypted databases, secure backups, and data classification rules." },
        ],
      },
    ],
  },
  {
    id: "recipe-for-vulnerable-system",
    heading: "The recipe for building a vulnerable system",
    blocks: [
      {
        type: "paragraph",
        text: "The recipe for building an exposed system is investing zero to minimum attention towards the security aspect.",
      },
      {
        type: "bullet-list",
        items: [
          "No encryption (no HTTPS) or open firewalls in the Network layer",
          "Outdated server software or loose permissions in the Server layer",
          "Badly written code with unvalidated input fields in the Application layer",
          "Unencrypted databases or weak passwords in the Data layer",
        ],
      },
    ],
  },
];
