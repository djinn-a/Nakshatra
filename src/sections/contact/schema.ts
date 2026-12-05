import { z } from "zod";

export const contactConfigSchema = z.object({
  sectionLabel: z.string().min(1),
  headingLine1: z.string().min(1),
  headingLine2: z.string().min(1),
  subtitle: z.string().min(1),
  phonePrefix: z.string(),
  phoneDisplay: z.string().min(1),
  phoneHref: z.string().min(1),
  formTitle: z.string().min(1),
  submitLabel: z.string().min(1),
  backdropImageUrl: z.string().min(1),
  endpointUrl: z.string().optional(),
});

export type ContactConfig = z.infer<typeof contactConfigSchema>;

export const CONTACT_DEFAULT_CONFIG: ContactConfig = {
  sectionLabel: "Start a conversation",
  headingLine1: "Your next home",
  headingLine2: "starts with a call",
  subtitle: "Tell us where you are and where you want to be. We reply within one working day.",
  phonePrefix: "Prefer to talk? Call ",
  phoneDisplay: "+91 78408 78508",
  phoneHref: "tel:+917840878508",
  formTitle: "Tell us what you need",
  submitLabel: "Send a Message",
  backdropImageUrl: "/assets/images/sunlit-forest-estate.webp",
  endpointUrl: "",
};
