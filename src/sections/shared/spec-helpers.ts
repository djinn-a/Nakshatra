import type { AuthorityField } from "@/types";

export function verified<T>(value: T): AuthorityField<T> {
  return { value, authority: "verified" };
}

export function visualRef<T>(value: T, note?: string): AuthorityField<T> {
  return note ? { value, authority: "visual-ref", note } : { value, authority: "visual-ref" };
}

export function unspecified<T>(value: T, note?: string): AuthorityField<T> {
  return note ? { value, authority: "unspecified", note } : { value, authority: "unspecified" };
}
