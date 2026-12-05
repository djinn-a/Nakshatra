export type TextSlotRole =
  | "heading"
  | "body"
  | "label"
  | "badge"
  | "cta"
  | "nav"
  | "meta";

export interface TextSlotSourceSpan {
  file: string;
  start: number;
  end: number;
  kind: "jsx-text" | "string-literal" | "template-literal";
}

export interface TextSlotDescriptor {
  id: string;
  label: string;
  role: TextSlotRole;
  defaultText: string;
  multiline: boolean;
  configKey?: string;
  sourceSpan: TextSlotSourceSpan;
}

export interface VariantTextManifest {
  category: string;
  variantId: string;
  slots: TextSlotDescriptor[];
}

export type TextOverrideMap = Record<string, string>;
export type VariantTextOverrides = Record<string, TextOverrideMap>;
