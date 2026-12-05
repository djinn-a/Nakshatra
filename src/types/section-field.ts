/** Typed editable field descriptors for Inspector UI (bounded max nesting depth = 2). */
export type SectionFieldType =
  | "text"
  | "textarea"
  | "url"
  | "boolean"
  | "string-list"
  | "item-list"
  | "asset";

export const MAX_FIELD_NESTING_DEPTH = 2;

export interface SectionField {
  key: string;
  label: string;
  type: SectionFieldType;
  required?: boolean;
  /** Sub-fields when type === "item-list" (max depth 2). */
  itemFields?: readonly SectionField[];
  minItems?: number;
  maxItems?: number;
  /** Realistic H4-compliant default inserted when user adds a new list item. */
  defaultItem?: Record<string, unknown>;
}
