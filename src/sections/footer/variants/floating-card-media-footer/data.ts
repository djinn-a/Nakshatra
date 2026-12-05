export interface FooterNavColumn {
  id: string;
  title: string;
  links: { id: string; label: string; href: string }[];
}

export const FLOATING_FOOTER_DATA = {
  backdropSrc: "/assets/images/misty-mountain-lake.webp",
  logoSrc: "/assets/placeholders/hero-product.svg",
  brandName: "Nakshatra",
  tagline: "Engineering resilient cloud, security, and applied AI architectures for global teams.",
  email: "studio@nakshatra.dev",
  phone: "+91 98110 42080",
  ctaLabel: "Contact Us",
  ctaHref: "#cta",
  navColumns: [
    { id: "c1", title: "SOLUTIONS", links: [{ id: "l1", label: "Cloud Foundations", href: "#services" }, { id: "l2", label: "Zero-Trust Security", href: "#services" }, { id: "l3", label: "Applied AI", href: "#services" }] },
    { id: "c2", title: "COMPANY", links: [{ id: "l4", label: "Methodology", href: "#methodology" }, { id: "l5", label: "Recognition", href: "#recognition" }, { id: "l6", label: "Clients", href: "#testimonials" }] },
    { id: "c3", title: "INSIGHTS", links: [{ id: "l7", label: "Architecture Briefs", href: "#insights" }, { id: "l8", label: "Case Studies", href: "#insights" }, { id: "l9", label: "Playbooks", href: "#insights" }] },
    { id: "c4", title: "CONNECT", links: [{ id: "l10", label: "Book a Briefing", href: "#cta" }, { id: "l11", label: "Partner Network", href: "#recognition" }, { id: "l12", label: "Support", href: "#footer" }] },
  ] as FooterNavColumn[],
  socials: [
    { id: "s1", label: "LinkedIn", href: "#footer", iconSrc: "/assets/tarpaulin/avatar-1.svg" },
    { id: "s2", label: "GitHub", href: "#footer", iconSrc: "/assets/tarpaulin/avatar-2.svg" },
    { id: "s3", label: "YouTube", href: "#footer", iconSrc: "/assets/tarpaulin/avatar-3.svg" },
    { id: "s4", label: "X", href: "#footer", iconSrc: "/assets/tarpaulin/avatar-4.svg" },
  ],
  newsletter: {
    heading: "Stay ahead of architecture shifts",
    description: "Monthly engineering briefs — zero fluff, straight from our principal leads.",
    placeholder: "Enter work email", buttonText: "Subscribe",
    consentText: "I agree to receive technical updates and accept the",
    privacyLabel: "Privacy Policy", successText: "You're subscribed to the monthly brief.",
  },
  media: {
    eyebrow: "FEATURED BRIEFING",
    heading: "Inside our zero-downtime multi-region migration blueprint",
    description: "Watch how our delivery squads cut cloud failover latency below 150ms across regulated workloads.",
    ctaText: "Watch Full Session", href: "#testimonials",
    thumbnailSrc: "/assets/images/golden-coastal-horizon.webp",
  },
  copyright: "NAKSHATRA STUDIO © 2026. All rights reserved.",
  legalLinks: [
    { id: "lg1", label: "Privacy Policy", href: "#footer" },
    { id: "lg2", label: "Terms of Service", href: "#footer" },
    { id: "lg3", label: "Security", href: "#footer" },
  ],
};
