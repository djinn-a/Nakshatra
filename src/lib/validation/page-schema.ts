import { z } from "zod";
import type { SectionCategory } from "@/types";

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const themePresetIdSchema = z.preprocess(
  (v) => (v === "editorial-warm" ? "minimal-light" : v),
  z.enum(["minimal-light", "midnight-dark"]),
);

export const surfaceVariantSchema = z.enum(["inherit", "light", "dark", "accent"]);

/** Dynamic slug check so adding new UI categories never requires schema edits. */
export const sectionCategorySchema = z
  .string().trim().min(1).max(64)
  .regex(SLUG_RE, "Category must be a lowercase kebab-case slug")
  .transform((v) => v as SectionCategory);

export const pageSectionInstanceSchema = z.object({
  instanceId: z.string().min(1),
  sectionTypeId: sectionCategorySchema,
  variantId: z.string().min(1),
  order: z.number().int().min(0),
  surface: surfaceVariantSchema,
  config: z.record(z.string(), z.unknown()),
  referenceUrl: z.string().refine((u) => /^https?:\/\//i.test(u), "Reference URL must use http(s)").nullable(),
  referenceHash: z.string().nullable(),
});

export const createPageInputSchema = z.object({
  ownerId: z.string().min(1),
  projectId: z.string().nullable().optional(),
  name: z.string().trim().min(1).max(120),
  description: z.string().max(500).optional(),
  themePresetId: themePresetIdSchema,
  sections: z.array(pageSectionInstanceSchema).max(50).optional(),
});

export const savePageInputSchema = z.object({
  pageId: z.string().min(1),
  ownerId: z.string().min(1),
  expectedVersion: z.number().int().min(1),
  name: z.string().trim().min(1).max(120),
  description: z.string().max(500),
  themePresetId: themePresetIdSchema,
  sections: z.array(pageSectionInstanceSchema).max(50),
});
