// Single responsibility: Topic sections 4-6 of the default BlogDetailArticle payload.
import type { BlogArticleTopicSection } from "./blog-detail-types";

export const ARTICLE_SECTIONS_PART_B: readonly BlogArticleTopicSection[] = [
  {
    id: "core-security-functions",
    heading: "Function",
    blocks: [
      { type: "paragraph", text: "Core security functions of the system, performed by the above security layers include:" },
      {
        type: "definition-list",
        items: [
          { label: "Identity & Access Management (IAM):", description: "Multi-factor authentication (MFA), role-based permissions" },
          { label: "Monitoring & Incident Response:", description: "Security Information and Event Management (SIEM) tools, automated alerts, and playbooks" },
          { label: "Governance, Risk & Compliance:", description: "Audits, privacy regulations (like GDPR) and risk assessments" },
        ],
      },
      {
        type: "rich-paragraph",
        segments: [
          { text: "The Digital architecture spanning websites, user workflows, servers, and databases, fully relies on a ", tone: "secondary" },
          { text: "secure-by-design foundation", bold: true, tone: "primary" },
          { text: " to deliver a truly resilient system. Without an embedded security system from the inception stage, it becomes a Herculean task to detect threats, address concerns and rebuild the code for secure systems. We will discuss the practical challenges about this in the subsequent sections of this write up.", tone: "secondary" },
        ],
      },
    ],
  },
  {
    id: "price-business-pays",
    heading: "The price that the business pays?",
    blocks: [
      {
        type: "paragraph",
        text: "Building the Digital Architecture simply without building resilience leads to a heavy price for the business. Theft can happen across layers like data theft between user and server, hacking the environment through a vulnerable OS, Malicious SQL code injection to manipulate and retrieve data, stealing raw database files.",
      },
    ],
  },
  {
    id: "the-fixing-stage",
    heading: "The Fixing stage",
    blocks: [
      { type: "subheading", text: "A fully painted house, with world class light fixtures and furniture that suddenly recognizes a leakage in the plumbing lines and an unearthed electrical system. Fixing this means scrapping that expensive putty wall, removing the paint and disrupting a beautifully done interior design. No house deserves this. The system architecture definitely doesn’t want this." },
      { type: "paragraph", text: "To fix a system built without a security foundation, you have to work backward like an emergency plumber. First, isolate the system by patching critical entry points and locking down open database doors to stop active bleeding. Next, audit and rewrite the core authentication and configuration files to enforce strict access rules. Finally, rebuild the middleware and infrastructure blueprints around the existing app so that security wraps over the code like an external framework, avoiding a total teardown while still establishing a safe perimeter." },
      { type: "paragraph", text: "In short, incorporating security architecture later onto the system means walking on eggshells, and that becomes more complex, expensive and prone to structural failure." },
      { type: "paragraph", text: "Digital platforms and systems are becoming more complex by the day, so any glitches in the security foundation leads to expensive fixes that may not be too effective." },
    ],
  },
];
