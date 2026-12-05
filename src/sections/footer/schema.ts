import { z } from "zod";

export const footerLinkSchema = z.object({ label: z.string().min(1), href: z.string().min(1) });
export const footerHoursRowSchema = z.object({ label: z.string().min(1), value: z.string().min(1) });
export const footerAddressSchema = z.object({
  label: z.string().min(1), address: z.string().min(1), iconType: z.enum(["phone", "email", "location"]), href: z.string().optional(),
});
export const footerSocialSchema = z.object({
  id: z.string().min(1), label: z.string().min(1), href: z.string().min(1), iconType: z.enum(["instagram", "facebook", "linkedin", "x"]),
});

export const footerConfigSchema = z.object({
  brandName: z.string().min(1), logoUrl: z.string().optional(), description: z.string().min(1),
  backdropImageUrl: z.string().min(1), companyHeading: z.string().min(1),
  companyLinks: z.array(footerLinkSchema).min(1).max(8), hoursHeading: z.string().min(1),
  hours: z.array(footerHoursRowSchema).min(1).max(6), locationHeading: z.string().min(1),
  addresses: z.array(footerAddressSchema).min(1).max(6), newsletterHeading: z.string().min(1),
  newsletterPlaceholder: z.string().min(1), newsletterButtonText: z.string().min(1),
  socialsHeading: z.string().min(1), socials: z.array(footerSocialSchema).min(1).max(6), copyrightText: z.string().min(1),
});
export type FooterLink = z.infer<typeof footerLinkSchema>;
export type FooterHoursRow = z.infer<typeof footerHoursRowSchema>;
export type FooterAddress = z.infer<typeof footerAddressSchema>;
export type FooterSocialItem = z.infer<typeof footerSocialSchema>;
export type FooterConfig = z.infer<typeof footerConfigSchema>;
export const FOOTER_DEFAULT_CONFIG: FooterConfig = {
  brandName: "Nakshatra Atelier", logoUrl: "", backdropImageUrl: "/assets/images/pine-valley-dusk-cabin.webp",
  description: "Crafting enduring architectural spaces and refined living experiences designed for modern serenity.",
  companyHeading: "Quick Links",
  companyLinks: [
    { label: "Home", href: "#hero" }, { label: "About Us", href: "#about" },
    { label: "Projects", href: "#projects" }, { label: "FAQs", href: "#faq" }, { label: "Contact", href: "#contact" },
  ],
  hoursHeading: "OPENING HOURS",
  hours: [{ label: "Mon - Sat :", value: "10:00 am - 6:00 pm" }, { label: "Sun :", value: "Closed" }],
  locationHeading: "Get In Touch",
  addresses: [
    { label: "Phone", address: "+91 98110 42080", iconType: "phone", href: "tel:+919811042080" },
    { label: "Email", address: "studio@nakshatra-atelier.com", iconType: "email", href: "mailto:studio@nakshatra-atelier.com" },
    { label: "Studio", address: "42 Horizon Enclave, Pine Ridge Road, Dehradun 248001", iconType: "location" },
  ],
  newsletterHeading: "Stay Ahead", newsletterPlaceholder: "Work email", newsletterButtonText: "Subscribe",
  socialsHeading: "Connect With Us", copyrightText: "NAKSHATRA ATELIER © 2026. All rights reserved.",
  socials: [
    { id: "ig", label: "Instagram", href: "https://instagram.com", iconType: "instagram" },
    { id: "fb", label: "Facebook", href: "https://facebook.com", iconType: "facebook" },
    { id: "li", label: "LinkedIn", href: "https://linkedin.com", iconType: "linkedin" },
  ],
};
