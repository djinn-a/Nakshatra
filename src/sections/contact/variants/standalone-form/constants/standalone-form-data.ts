// Single responsibility: Standalone Contact Form defaults & field definitions.
import { CONTACT_DEFAULT_CONFIG, type ContactConfig } from "../../../schema";

export interface FormFieldDef {
  readonly name: string;
  readonly label: string;
  readonly placeholder: string;
  readonly required: boolean;
  readonly type: "text" | "tel" | "email";
}

export const TOP_CONTACT_FIELDS: readonly FormFieldDef[] = [
  { name: "fullName", label: "Full Name", placeholder: "Your Name", required: true, type: "text" },
  { name: "phoneNumber", label: "Phone Number", placeholder: "Your Phone Number", required: true, type: "tel" },
  { name: "email", label: "Email", placeholder: "Your Email", required: true, type: "email" },
  { name: "location", label: "Location", placeholder: "Your Location", required: false, type: "text" },
];

export const MESSAGE_FIELD = {
  name: "message",
  label: "Message",
  placeholder: "Your Message",
  required: false,
} as const;

export const STANDALONE_FORM_ASSETS = {
  desktopBgSrc: "/assets/contact-us/form-bg-desktop.svg",
  mobileBgSrc: "/assets/contact-us/form-bg-mobile.webp",
  ctaIconSrc: "/assets/contact-us/cta-arrow-icon.svg",
  captchaIconSrc: "/assets/contact-us/recaptcha-icon.svg",
} as const;

export function resolveStandaloneFormData(config: Partial<ContactConfig>) {
  const merged: ContactConfig = { ...CONTACT_DEFAULT_CONFIG, ...config };
  const isDefaultTitle = merged.formTitle === CONTACT_DEFAULT_CONFIG.formTitle;
  const isDefaultBtn = merged.submitLabel === CONTACT_DEFAULT_CONFIG.submitLabel;
  return {
    heading: isDefaultTitle ? "Get In Touch" : merged.formTitle,
    submitButtonText: isDefaultBtn ? "Send Message" : merged.submitLabel,
    ...STANDALONE_FORM_ASSETS,
  };
}

