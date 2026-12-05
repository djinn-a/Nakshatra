// Single responsibility: Article blocks 4–5 (comparison table & inline newsletter) for blog-article-toc.
import type { BlogTocBlock } from "./blog-toc-types";

export const ARTICLE_BLOCKS_B: BlogTocBlock[] = [
  {
    id: "sec-4",
    heading: "The recipe for building a vulnerable system",
    paragraphs: [
      "The recipe for building an exposed system is investing zero to minimum attention towards the security aspect.",
    ],
    bulletItems: [
      "No encryption (no HTTPS) or open firewalls in the Network layer",
      "Outdated server software or loose permissions in the Server layer",
      "Badly written code with unvalidated input fields in the Application layer",
      "Unencrypted databases or weak passwords in the Data layer",
    ],
    table: {
      layerHeader: "ARCHITECTURE LAYER",
      focusHeader: "PRIMARY FOCUS",
      benefitHeader: "BUSINESS BENEFIT",
      rows: [
        { id: "row-1", layer: "Network Layer", focus: "Firewalls, segmentation and secure\nconnectivity", benefit: "Reduces unauthorized access" },
        { id: "row-2", layer: "Endpoint Layer", focus: "Device and server protection", benefit: "Limits device-level threats" },
        { id: "row-3", layer: "Application Layer", focus: "Secure coding, testing and access controls", benefit: "Protects applications and users" },
        { id: "row-4", layer: "Data Layer", focus: "Encryption, backups and permissions", benefit: "Protects sensitive business data" },
      ],
    },
  },
  {
    id: "sec-5",
    heading: "Function",
    paragraphs: ["Core security functions of the system, performed by the above security layers include:"],
    labeledItems: [
      { id: "fn-1", label: "Identity & Access Management (IAM):", description: "Multi-factor authentication (MFA), role-based permissions" },
      { id: "fn-2", label: "Monitoring & Incident Response:", description: "Security Information and Event Management (SIEM) tools, automated alerts, and playbooks" },
      { id: "fn-3", label: "Governance, Risk & Compliance:", description: "Audits, privacy regulations (like GDPR) and risk assessments" },
    ],
    closingParagraphs: [
      "The Digital architecture spanning websites, user workflows, servers, and databases, fully relies on a secure-by-design foundation to deliver a truly resilient system. Without an embedded security system from the inception stage, it becomes a Herculean task to detect threats, address concerns and rebuild the code for secure systems.\nWe will discuss the practical challenges about this in the subsequent sections of this write up.",
    ],
    newsletterCallout: {
      title: "Stay Ahead of Digital Transformation",
      description: "Get practical insights on cybersecurity, Salesforce, cloud infrastructure and emerging technology trends delivered to your inbox.",
      placeholder: "Work email",
      buttonText: "Subscribe",
      consentText: "By subscribing, you agree to receive Cordinit updates. You can unsubscribe at any time.",
    },
  },
];
