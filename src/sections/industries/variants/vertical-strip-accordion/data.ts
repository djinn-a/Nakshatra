export interface StripBusinessItem {
  id: string;
  name: string;
  description: string;
  href: string;
  image: string;
  mirrored?: boolean;
}

export const STRIP_BUSINESSES: StripBusinessItem[] = [
  { id: "digital", name: "Vserve Digital Solution", description: "Technology and creative solutions engineered for scalable digital business growth.", href: "#digital", image: "/assets/images/cliffside-glass-pavilion.webp" },
  { id: "advaitam", name: "Advaitam", description: "Luxury architectural real estate inspired by Advaita philosophy and natural serenity.", href: "#advaitam", image: "/assets/images/sunlit-forest-estate.webp" },
  { id: "fincare", name: "Vserve Fincare", description: "Structured financial services and advisory tailored for modern enterprise growth.", href: "#fincare", image: "/assets/images/green-institutional-campus.webp" },
  { id: "wealth", name: "Vserve Wealth", description: "Unbiased wealth management and portfolio guidance extending beyond major metros.", href: "#wealth", image: "/assets/images/minimalist-courtyard-home.webp" },
  { id: "hiring", name: "Vserve Hiring", description: "An AI-powered recruitment aggregator connecting enterprises with precisely matched talent through data-driven sourcing and intelligent screening.", href: "#hiring", image: "/assets/images/evergreen-glass-retreat.webp", mirrored: true },
];
