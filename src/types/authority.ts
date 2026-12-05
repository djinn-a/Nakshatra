/** Per-field authority tag enforcing PRD H1 + H2 + H5 at schema level. */
export type AuthorityLevel = "verified" | "visual-ref" | "unspecified";

export interface AuthorityField<T> {
  value: T;
  authority: AuthorityLevel;
  note?: string;
}

export const verified = <T>(
  value: T,
  note?: string,
): AuthorityField<T> => ({ value, authority: "verified", ...(note ? { note } : {}) });

export const visualRef = <T>(
  value: T,
  note?: string,
): AuthorityField<T> => ({ value, authority: "visual-ref", ...(note ? { note } : {}) });

export const unspecified = (note?: string): AuthorityField<null> => ({
  value: null,
  authority: "unspecified",
  ...(note ? { note } : {}),
});
