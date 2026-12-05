// Single responsibility: Static form status copy, intent items, and SVG cutout paths for Aperture Contact.

export interface ContactIntentItem {
  readonly index: string;
  readonly value: string;
  readonly subtitle: string;
}

export const CONTACT_FORM_MESSAGES = {
  submittingLabel: "Sending...",
  sentMessage: "Thank you — we received your note and will reply within one working day.",
  errorMessage: "Unable to send right now. Please try again or call us directly.",
} as const;

export const CONTACT_INTENT_ITEMS: readonly ContactIntentItem[] = [
  { index: "01", value: "Buy a home", subtitle: "Private luxury villa or estate" },
  { index: "02", value: "Invest in a plot", subtitle: "Freehold plots with high growth" },
  { index: "03", value: "Create a second home", subtitle: "Serene mountain retreat" },
  { index: "04", value: "Book a private site visit", subtitle: "Guided tour in Jim Corbett" },
] as const;

export const DESKTOP_CUTOUT_PATH =
  "M -20 -20 H 1318 V 464 H -20 Z M 49.79 81.32 L 2.39 323.82 C -9.68 385.57 37.61 443 100.53 443 H 1196.84 C 1260.52 443 1307.98 384.27 1294.62 322.01 L 1242.55 79.51 C 1232.66 33.42 1191.92 0.5 1144.78 0.5 H 147.94 C 100.11 0.5 58.97 34.37 49.79 81.32 Z";

export const MOBILE_CUTOUT_PATH =
  "M -10 -10 H 373 V 366 H -10 Z M 0.0300248 343.159 L 23.3446 11.1594 C 23.786 4.87365 29.014 0 35.3152 0 H 330.331 C 336.678 0 341.927 4.94168 342.309 11.2766 L 362.36 343.277 C 362.777 350.176 357.294 356 350.382 356 H 12.0005 C 5.04214 356 -0.457427 350.101 0.0300248 343.159 Z";
