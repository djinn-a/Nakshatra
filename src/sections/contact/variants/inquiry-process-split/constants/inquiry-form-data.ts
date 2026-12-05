// Single responsibility: Static form fields, interest pills & copy defaults for Inquiry & Process Split.
import { CONTACT_DEFAULT_CONFIG, type ContactConfig } from "../../../schema";
import type { InquiryFormField, InquiryFormState } from "./inquiry-types";

export const INQUIRY_FORM_FIELDS: readonly InquiryFormField[] = [
  { name: "firstName", label: "First Name", type: "text", placeholder: "First Name", required: true, autoComplete: "given-name" },
  { name: "lastName", label: "Last Name", type: "text", placeholder: "Last Name", required: true, autoComplete: "family-name" },
  { name: "email", label: "Business Email", type: "email", placeholder: "Your Email", required: true, autoComplete: "email" },
  { name: "company", label: "Company", type: "text", placeholder: "Your Company", required: true, autoComplete: "organization" },
  { name: "jobTitle", label: "Job Title", type: "text", placeholder: "Your Job Title", required: true, autoComplete: "organization-title" },
  { name: "phone", label: "Phone Number", type: "tel", placeholder: "Your Phone Number", required: true, autoComplete: "tel-national" },
];

export const INITIAL_FORM_STATE: InquiryFormState = {
  firstName: "", lastName: "", email: "", company: "", jobTitle: "", phone: "",
  helpDetails: "", introCall: false, privacy: false,
};

export const INTERESTS_LIST: readonly string[] = [
  "Cybersecurity", "Managed Services", "AI & Automation", "Application Engineering",
  "Data & Integration", "Salesforce", "Cloud & Infrastructure", "Something else",
];

export function resolveInquiryFormCopy(config?: Partial<ContactConfig>) {
  const merged = { ...CONTACT_DEFAULT_CONFIG, ...config };
  const isDefaultSubmit = !config?.submitLabel || config.submitLabel === CONTACT_DEFAULT_CONFIG.submitLabel;
  return {
    interestTitle: "What can we help you with?",
    requirementLabel: "Tell us about your requirement.",
    requirementPlaceholder: "Briefly describe what you're looking to achieve...",
    introCallLabel: "I would like to book a brief introductory call to discuss this.",
    privacyPart1: "I agree that Cordinit may use my details to process my enquiry in accordance with the ",
    privacyLink: "Privacy Policy",
    privacyPart2: ".",
    submitLabel: isDefaultSubmit ? "Submit" : merged.submitLabel,
    scheduleLabel: "Schedule a Call",
  };
}
