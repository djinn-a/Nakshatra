// Single responsibility: Callout & media interfaces for blog-article-toc.
export interface BlogTocMediaImage {
  url: string;
  alt: string;
}

export interface BlogTocNewsletterData {
  title: string;
  description: string;
  placeholder: string;
  buttonText: string;
  consentText: string;
}

export interface BlogTocMediaCalloutData {
  thumbnail?: BlogTocMediaImage;
  title: string;
  description: string;
  ctaText: string;
  ctaHref: string;
}
