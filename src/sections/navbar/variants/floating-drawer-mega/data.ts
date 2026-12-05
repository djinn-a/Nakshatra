export interface DrawerBusiness {
  id: string;
  name: string;
  summary: string;
  href: string;
  image: string;
}

export const DRAWER_NAV = [
  { label: "About", href: "#about" },
  { label: "Business", href: null },
  { label: "Investors", href: "#investors" },
  { label: "Careers", href: "#careers" },
  { label: "Contact", href: "#contact" },
] as const;

export const DRAWER_BUSINESSES: DrawerBusiness[] = [
  { id: "digital", name: "Vserve Digital Solution", summary: "Technology and creative solutions for business growth.", href: "#digital", image: "/assets/images/cliffside-glass-pavilion.webp" },
  { id: "advaitam", name: "Advaitam", summary: "Luxury real estate inspired by Advaita and nature.", href: "#advaitam", image: "/assets/images/minimalist-courtyard-home.webp" },
  { id: "fincare", name: "Vserve Fincare", summary: "Strategic financial solutions built for enduring growth.", href: "#fincare", image: "/assets/images/green-institutional-campus.webp" },
  { id: "wealth", name: "Vserve Wealth", summary: "Unbiased wealth guidance beyond major metros.", href: "#wealth", image: "/assets/images/foothills-residential-villa.webp" },
  { id: "hiring", name: "Vserve Hiring", summary: "AI-powered hiring for smarter talent matching.", href: "#hiring", image: "/assets/images/terrace-lounge-sunset.webp" },
];

export const DRAWER_COLUMNS: string[][] = [
  ["digital", "advaitam", "hiring"],
  ["fincare", "wealth"],
];
