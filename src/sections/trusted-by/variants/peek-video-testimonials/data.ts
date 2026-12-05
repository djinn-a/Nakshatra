export interface VideoTestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  image: string;
  href: string;
}

export const PEEK_TESTIMONIALS_DATA = {
  eyebrow: "CLIENT VOICES",
  title: "What engineering leaders say",
  description: "Real outcomes from teams that modernized their core cloud, data, and AI platforms with us.",
  items: [
    {
      id: "t-1", name: "Ananya Deshmukh", role: "VP of Platform Engineering", company: "Vanguard Grid",
      quote: "Cut multi-region deployment lead times by 68% while passing our strictest compliance audit on the first pass.",
      image: "/assets/images/foothills-residential-villa.webp", href: "#testimonials",
    },
    {
      id: "t-2", name: "Rohan Kulkarni", role: "Chief Technology Officer", company: "Meridian FinTech",
      quote: "Their architecture blueprint gave our 80-engineer org a single golden path without slowing product shipping.",
      image: "/assets/images/terrace-lounge-sunset.webp", href: "#testimonials",
    },
    {
      id: "t-3", name: "Meera Nair", role: "Head of Data & AI", company: "Solstice Health",
      quote: "Moving from ad-hoc prototypes to deterministic, audited RAG pipelines took six weeks instead of six months.",
      image: "/assets/images/timber-forest-villa.webp", href: "#testimonials",
    },
    {
      id: "t-4", name: "Vikramaditya Rao", role: "Director of Security", company: "Aether Cloud",
      quote: "Zero-trust identity boundaries and automated posture drift checks are now invisible to developers.",
      image: "/assets/images/mountain-garden-residence.webp", href: "#testimonials",
    },
    {
      id: "t-5", name: "Kabir Malhotra", role: "SVP Infrastructure", company: "Helios Logistics",
      quote: "We consolidated four legacy data silos into one real-time telemetry layer with 42% lower compute spend.",
      image: "/assets/images/tropical-infinity-pool.webp", href: "#testimonials",
    },
  ] as VideoTestimonialItem[],
};
