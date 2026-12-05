import { z } from "zod";

const faqItemSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
});

export const faqConfigSchema = z.object({
  eyebrow: z.string(),
  showBadge: z.boolean().optional(),
  heading: z.string().min(1),
  subtitle: z.string().optional(),
  items: z.array(faqItemSchema).min(2).max(10),
});

export type FaqConfig = z.infer<typeof faqConfigSchema>;

export const FAQ_DEFAULT_CONFIG: FaqConfig = {
  eyebrow: "FAQ",
  showBadge: true,
  heading: "Frequently asked questions",
  subtitle: "Clear, transparent answers covering architecture, live editing, and AI handoff workflows.",
  items: [
    { question: "Can I swap in my own React & CSS sections?", answer: "Yes. Replace any section's view.tsx file while keeping its typed contract and specs intact." },
    { question: "Does Phase 1 work without Supabase keys?", answer: "Yes. Local JSON + filesystem fallback activates automatically with full API parity." },
    { question: "How do AI agents read my composed pages?", answer: "Connect via the read-only /api/mcp endpoint using a scoped Bearer token." },
    { question: "Are visual references always up to date?", answer: "Every reference is verified against your page's compositionHash so stale captures are never served silently." },
  ],
};
