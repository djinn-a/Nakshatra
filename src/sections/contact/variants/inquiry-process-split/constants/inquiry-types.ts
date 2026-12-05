// Single responsibility: Type definitions for Inquiry & Process Split contact variant.
export type InquiryFormFieldName =
  | "firstName"
  | "lastName"
  | "email"
  | "company"
  | "jobTitle"
  | "phone";

export interface InquiryFormField {
  readonly name: InquiryFormFieldName;
  readonly label: string;
  readonly type: string;
  readonly placeholder: string;
  readonly required: boolean;
  readonly autoComplete: string;
}

export interface InquiryFormState {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  jobTitle: string;
  phone: string;
  helpDetails: string;
  introCall: boolean;
  privacy: boolean;
}

export interface ProcessStepItem {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export type DirectoryIconKey = "business" | "media" | "partnerships" | "careers";

type BaseDirectoryCard = { id: string; icon: DirectoryIconKey; title: string };

export type DirectoryCardItem =
  | (BaseDirectoryCard & { type: "person"; name: string; role: string; email: string; ctaText: string })
  | (BaseDirectoryCard & { type: "info"; description: string; email: string; ctaText: string })
  | (BaseDirectoryCard & { type: "links"; links: ReadonlyArray<{ text: string; href: string }> });
