// Single responsibility: Split Pebble Contact Form defaults, fields & info card data.
import { CONTACT_DEFAULT_CONFIG, type ContactConfig } from "../../../schema";

export interface SplitFieldDef {
  readonly name: string;
  readonly label: string;
  readonly placeholder: string;
  readonly required: boolean;
  readonly type: "text" | "tel" | "email";
}

export const TOP_CONTACT_FIELDS: readonly SplitFieldDef[] = [
  { name: "fullName", label: "Full Name", placeholder: "Your Name", required: true, type: "text" },
  { name: "phoneNumber", label: "Phone Number", placeholder: "Your Phone Number", required: true, type: "tel" },
  { name: "email", label: "Email", placeholder: "Your Email", required: true, type: "email" },
  { name: "location", label: "Location", placeholder: "Your Location", required: false, type: "text" },
];

export const MESSAGE_FIELD = {
  name: "message", label: "Message", placeholder: "Your Message", required: false,
} as const;

export const SPLIT_PEBBLE_ASSETS = {
  desktopBgSrc: "/assets/contact-us/home-form-bg-desktop.webp",
  mobileBgSrc: "/assets/contact-us/home-form-bg-mobile.webp",
  logoSrc: "/logo-dark.svg",
  logoWhiteSrc: "/logo-white.svg",
  ctaIconSrc: "/assets/contact-us/cta-arrow-icon.svg",
  captchaIconSrc: "/assets/contact-us/recaptcha-icon.svg",
} as const;

export const SOCIAL_LINKS = [
  { id: "instagram", label: "Instagram", href: "https://instagram.com" },
  { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com" },
  { id: "facebook", label: "Facebook", href: "https://facebook.com" },
] as const;

export function resolveSplitPebbleData(config: Partial<ContactConfig>) {
  const merged: ContactConfig = { ...CONTACT_DEFAULT_CONFIG, ...config };
  const isDefaultTitle = merged.formTitle === CONTACT_DEFAULT_CONFIG.formTitle;
  const isDefaultBtn = merged.submitLabel === CONTACT_DEFAULT_CONFIG.submitLabel;
  return {
    heading: isDefaultTitle ? "Get In Touch" : merged.formTitle,
    submitButtonText: isDefaultBtn ? "Send Message" : merged.submitLabel,
    slogan: "Have a project in mind? Talk to our team for the right digital solution.",
    phone: merged.phoneDisplay, phoneHref: merged.phoneHref,
    email: "hello@nakshatrastudio.com", emailHref: "mailto:hello@nakshatrastudio.com",
    ...SPLIT_PEBBLE_ASSETS,
  };
}
