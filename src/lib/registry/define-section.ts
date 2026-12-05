import {
  MAX_FIELD_NESTING_DEPTH,
  type SectionDefinition,
  type SectionField,
} from "@/types";

function assertFieldDepth(fields: readonly SectionField[], depth = 1): void {
  for (const field of fields) {
    if (field.type === "item-list") {
      if (depth > MAX_FIELD_NESTING_DEPTH) {
        throw new Error(`Field "${field.key}" exceeds max nesting depth (${MAX_FIELD_NESTING_DEPTH}).`);
      }
      if (!field.itemFields || field.itemFields.length === 0) {
        throw new Error(`item-list field "${field.key}" must declare itemFields.`);
      }
      assertFieldDepth(field.itemFields, depth + 1);
    }
  }
}

function assertUniqueVariants(def: SectionDefinition<unknown>): void {
  if (def.variants.length === 0) {
    throw new Error(`Section "${def.id}" must define at least one layout variant.`);
  }
  const seen = new Set<string>();
  for (const variant of def.variants) {
    if (seen.has(variant.id)) {
      throw new Error(`Duplicate variant "${variant.id}" in section "${def.id}".`);
    }
    seen.add(variant.id);
  }
}

/** Validated plug-in factory for registering user-authored sections safely. */
export function defineSection<TConfig>(
  definition: SectionDefinition<TConfig>,
): SectionDefinition<TConfig> {
  assertUniqueVariants(definition as SectionDefinition<unknown>);
  assertFieldDepth(definition.fields);
  const parsed = definition.configSchema.safeParse(definition.defaultConfig);
  if (!parsed.success) {
    throw new Error(
      `Invalid defaultConfig for section "${definition.id}": ${parsed.error.issues[0]?.message ?? "schema mismatch"}`,
    );
  }
  return definition;
}
