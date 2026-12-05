import type { SectionField } from "@/types";

export const TEAM_FIELDS: readonly SectionField[] = [
  { key: "eyebrow", label: "Eyebrow", type: "text", required: true },
  { key: "heading", label: "Heading", type: "text", required: true },
  { key: "description", label: "Description", type: "textarea", required: true },
  {
    key: "members",
    label: "Team Members",
    type: "item-list",
    minItems: 1,
    maxItems: 12,
    itemFields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "role", label: "Role", type: "text", required: true },
      { key: "description", label: "Bio", type: "textarea", required: true },
      { key: "imageSrc", label: "Portrait Image", type: "asset", required: true },
    ],
    defaultItem: {
      id: "new-team-member",
      name: "Ananya Rao",
      role: "Senior Design Strategist",
      description: "Bridging architectural research and thoughtful spatial storytelling for modern living.",
      imageSrc: "/assets/images/cliffside-glass-pavilion.webp",
    },
  },
];
