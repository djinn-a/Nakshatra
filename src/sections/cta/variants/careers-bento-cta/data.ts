export interface CareerBentoCard {
  id: string;
  eyebrow: string;
  title: string;
  image: string;
  href: string;
  size: "lg" | "sm";
}

export const CAREERS_INTRO =
  "Fuel your ambition in an environment where innovation meets impact. At Vserve, we're building a future together.";

export const CAREERS_CARDS: CareerBentoCard[] = [
  { id: "jobs", eyebrow: "Find your next role", title: "Job Opportunities", image: "/assets/images/foothills-residential-villa.webp", href: "#careers", size: "lg" },
  { id: "life", eyebrow: "Meet the people", title: "Life at Vserve", image: "/assets/images/timber-forest-villa.webp", href: "#life", size: "sm" },
  { id: "values", eyebrow: "What guides us", title: "Our Values", image: "/assets/images/mountain-garden-residence.webp", href: "#values", size: "sm" },
];
