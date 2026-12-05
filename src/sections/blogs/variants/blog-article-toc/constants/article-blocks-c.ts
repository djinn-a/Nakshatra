// Single responsibility: Article blocks 6–8 (media callout & subsections) for blog-article-toc.
import type { BlogTocBlock } from "./blog-toc-types";

export const ARTICLE_BLOCKS_C: BlogTocBlock[] = [
  {
    id: "sec-6",
    heading: "The price that the business pays?",
    paragraphs: [
      "Building the Digital Architecture simply without building resilience leads to a heavy price for the business.\nTheft can happen across layers like data theft between user and server, hacking the environment through a vulnerable OS, Malicious SQL code injection to manipulate and retrieve data, stealing raw database files.",
    ],
  },
  {
    id: "sec-7",
    heading: "The Fixing stage",
    leadBoldText: "A fully painted house, with world class light fixtures and furniture that suddenly recognizes a leakage in the plumbing lines and an unearthed electrical system. Fixing this means scrapping that expensive putty wall, removing the paint and disrupting a beautifully done interior design.\nNo house deserves this. The system architecture definitely doesn’t want this.",
    paragraphs: [
      "To fix a system built without a security foundation, you have to work backward like an emergency plumber. First, isolate the system by patching critical entry points and locking down open database doors to stop active bleeding. Next, audit and rewrite the core authentication and configuration files to enforce strict access rules. Finally, rebuild the middleware and infrastructure blueprints around the existing app so that security wraps over the code like an external framework, avoiding a total teardown while still establishing a safe perimeter.",
      "In short, incorporating security architecture later onto the system means walking on eggshells, and that becomes more complex, expensive and prone to structural failure.",
      "Digital platforms and systems are becoming more complex by the day, so any glitches in the security foundation leads to expensive fixes that may not be too effective.",
    ],
    mediaCallout: {
      thumbnail: { url: "/assets/images/cliffside-glass-pavilion.webp", alt: "Technology, security and transformation in conversation" },
      title: "Technology, security & transformation in conversation.",
      description: "Insights from Cordinit’s technology and security experts on building secure, intelligent organisations.",
      ctaText: "WATCH CONVERSATION",
      ctaHref: "#media-conversation",
    },
  },
  {
    id: "sec-8",
    heading: "The optimal strategy: A harmonious culmination",
    leadBoldText: "The optimal way to go about this is:",
    bulletItems: [
      "Predictive Analysis of Potential risks",
      "Incorporating security directly across every layer of the IT architecture as we discussed before",
    ],
    closingBoldText: "This approach is required to prevent exponentially inflated fixing costs and system downtime.",
    subSections: [
      { id: "sub-1", subHeading: "From the perspective of a thriving Business", paragraphs: ["A business lives and breathes Data. At the end of the day, no business wants data theft or loss due to an oversight during the building stage. This is the stage where mistakes can happen and can be corrected at a minimal cost and impact. Often businesses have dual requirements of growing digitally through a robust website and design, and security measures that make their websites, apps and APIs resilient to threats. Finding a partner that deeply understands this can be challenging. So before investing in just the Digital Architecture and online presence, make sure your security foundation is rock-solid with no glitches and leakages or find a partner who can handle both right from the scratch."] },
      { id: "sub-2", subHeading: "An Afterword", paragraphs: ["Building Security Architecture at the first stage of IT architecture is no more a choice. It is a necessity. If a business owner wants a seamless digital footprint, a system that is resilient, sound and functional from the start, improving the functions or other interfaces becomes much simpler. The order should not change- Security Architecture and then the Digital Architecture and never the other way around for reasons discussed above.", "Getting the sequence right saves your team from costly rewrites down the road. It ensures your technology scales as fast as your ambition."] },
    ],
  },
];
