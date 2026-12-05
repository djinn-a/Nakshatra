import { z } from "zod";

export const teamMemberSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  role: z.string().min(1),
  description: z.string().min(1),
  imageSrc: z.string().min(1),
});

export const teamConfigSchema = z.object({
  eyebrow: z.string().min(1),
  heading: z.string().min(1),
  description: z.string().min(1),
  members: z.array(teamMemberSchema).min(1).max(12),
});

export type TeamMemberItem = z.infer<typeof teamMemberSchema>;
export type TeamConfig = z.infer<typeof teamConfigSchema>;

export const TEAM_DEFAULT_CONFIG: TeamConfig = {
  eyebrow: "THE PEOPLE BEHIND THE WORK",
  heading: "Specialists brought together around the craft.",
  description: "Our studio unites specialists across architecture, structural engineering, landscape ecology, materials, lighting, and delivery.",
  members: [
    { id: "arjun-mehta", name: "Arjun Mehta", role: "Principal Architect & Managing Director",
      description: "Guiding master-planned sanctuaries from early site ecology through enduring architectural execution.", imageSrc: "/assets/images/minimalist-courtyard-home.webp" },
    { id: "claire-bennett", name: "Claire Bennett", role: "Director of Landscape & Environmental Design",
      description: "Integrating native foothills flora, passive cooling, and rainwater stewardship into every residential enclave.", imageSrc: "/assets/images/foothills-residential-villa.webp" },
    { id: "rohan-kulkarni", name: "Rohan Kulkarni", role: "Head of Structural & Sustainable Systems",
      description: "Translating complex low-carbon structural assemblies into calm, resilient, generation-ready buildings.", imageSrc: "/assets/images/green-institutional-campus.webp" },
    { id: "elena-rossi", name: "Elena Rossi", role: "Lead Interior & Materiality Director",
      description: "Curating tactile stone, timber, and daylight choreography that age gracefully with daily living.", imageSrc: "/assets/images/mountain-garden-residence.webp" },
    { id: "dev-sharma", name: "Dev Sharma", role: "Director of Daylight & Spatial Experience",
      description: "Shaping quiet horizon views and human-scale proportions across residential and hospitality spaces.", imageSrc: "/assets/images/terrace-lounge-sunset.webp" },
    { id: "maya-lin", name: "Maya Lin", role: "Partner, Delivery & Client Stewardship",
      description: "Aligning craftspeople, engineers, and homeowners for transparent milestones and seamless handover.", imageSrc: "/assets/images/timber-forest-villa.webp" },
  ],
};
