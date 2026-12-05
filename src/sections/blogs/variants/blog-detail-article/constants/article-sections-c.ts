// Single responsibility: Topic section 7 of the default BlogDetailArticle payload.
import type { BlogArticleTopicSection } from "./blog-detail-types";

export const ARTICLE_SECTIONS_PART_C: readonly BlogArticleTopicSection[] = [
  {
    id: "optimal-strategy-harmonious-culmination",
    heading: "The optimal strategy: A harmonious culmination",
    blocks: [
      { type: "subheading", text: "The optimal way to go about this is:" },
      {
        type: "bullet-list",
        items: [
          "Predictive Analysis of Potential risks",
          "Incorporating security directly across every layer of the IT architecture as we discussed before",
        ],
      },
      {
        type: "subheading",
        text: "This approach is required to prevent exponentially inflated fixing costs and system downtime.",
      },
      { type: "subheading", text: "From the perspective of a thriving Business" },
      {
        type: "paragraph",
        text: "A business lives and breathes Data. At the end of the day, no business wants data theft or loss due to an oversight during the building stage. This is the stage where mistakes can happen and can be corrected at a minimal cost and impact. Often businesses have dual requirements of growing digitally through a robust website and design, and security measures that make their websites, apps and APIs resilient to threats. Finding a partner that deeply understands this can be challenging. So before investing in just the Digital Architecture and online presence, make sure your security foundation is rock-solid with no glitches and leakages or find a partner who can handle both right from the scratch.",
      },
      { type: "subheading", text: "An Afterword" },
      {
        type: "paragraph",
        text: "Building Security Architecture at the first stage of IT architecture is no more a choice. It is a necessity. If a business owner wants a seamless digital footprint, a system that is resilient, sound and functional from the start, improving the functions or other interfaces becomes much simpler. The order should not change- Security Architecture and then the Digital Architecture and never the other way around for reasons discussed above.",
      },
      {
        type: "paragraph",
        text: "Getting the sequence right saves your team from costly rewrites down the road. It ensures your technology scales as fast as your ambition.",
      },
    ],
  },
];
