import { z } from "zod";

export const trustedByConfigSchema = z.object({
  heading: z.string().min(1),
  logoName: z.string().min(1),
  lightLogoSrc: z.string().min(1),
  darkLogoSrc: z.string().min(1),
  logoWidth: z.number().int().positive(),
  logoHeight: z.number().int().positive(),
  speedSeconds: z.number().positive(),
  repeatPerSequence: z.number().int().min(1).max(12),
});

export type TrustedByConfig = z.infer<typeof trustedByConfigSchema>;

export const TRUSTED_BY_DEFAULT_CONFIG: TrustedByConfig = {
  heading: "Trusted by Industry Leaders",
  logoName: "Nakshatra Partner",
  lightLogoSrc: "/logo-dark.svg",
  darkLogoSrc: "/logo-white.svg",
  logoWidth: 140,
  logoHeight: 40,
  speedSeconds: 30,
  repeatPerSequence: 6,
};
