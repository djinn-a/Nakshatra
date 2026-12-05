// Single responsibility: Static process steps & 2x2 contact directory data for Inquiry & Process Split.
import type { DirectoryCardItem, ProcessStepItem } from "./inquiry-types";

export const PROCESS_TITLE = "What happens next";

export const PROCESS_STEPS: readonly ProcessStepItem[] = [
  {
    id: "review",
    number: "1",
    title: "We Review",
    description: "Our team reviews your enquiry to identify the right people to involve.",
  },
  {
    id: "connect",
    number: "2",
    title: "We Connect",
    description: "We’ll get back to you within one business day to discuss your requirements and next steps.",
  },
  {
    id: "understand",
    number: "3",
    title: "We understand",
    description: "We’ll discuss your objectives, challenges and priorities before recommending a way forward.",
  },
  {
    id: "forward",
    number: "4",
    title: "We move forward",
    description: "If there’s a fit, we’ll define the right scope, approach and next steps together.",
  },
];

export const DIRECTORY_HEADER = {
  title: "Work With Cordinit",
  subtitle: "We work with organisations to build, secure and transform their digital future.",
};

export const DIRECTORY_CARDS: readonly DirectoryCardItem[] = [
  { id: "new-business", type: "person", icon: "business", title: "New Business", name: "Mohd. Rashid Khan", role: "Chief Growth Officer", email: "business@cordinit.co.in", ctaText: "Book a Call" },
  { id: "media", type: "person", icon: "media", title: "Media & Press Inquiries", name: "Christina Adams", role: "EVP, Marketing & Communications", email: "media@cordinit.co.in", ctaText: "Book a Call" },
  { id: "partnerships", type: "info", icon: "partnerships", title: "Partnerships", description: "For technology partners, strategic partners and business collaborations.", email: "partnerships@cordinit.co.in", ctaText: "Book a Call" },
  { id: "careers", type: "links", icon: "careers", title: "Careers", links: [{ text: "View Open Roles", href: "#" }, { text: "View Internships", href: "#" }] },
];
