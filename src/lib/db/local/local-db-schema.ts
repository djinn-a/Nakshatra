import { z } from "zod";
import { pageSectionInstanceSchema, sectionCategorySchema, surfaceVariantSchema, themePresetIdSchema } from "@/lib/validation/page-schema";
import { mcpTokenRecordSchema } from "@/lib/validation/auth-schema";

export const localTemplateSchema = z.object({
  id: z.string().min(1), ownerId: z.string().min(1), name: z.string().min(1).max(120), description: z.string().max(500),
  themePresetId: themePresetIdSchema,
  items: z.array(z.object({ sectionTypeId: sectionCategorySchema, variantId: z.string().min(1), surface: surfaceVariantSchema.optional() })).min(1),
  createdAt: z.string().min(1), updatedAt: z.string().min(1),
});

export const localProjectSchema = z.object({
  id: z.string().min(1), ownerId: z.string().min(1), name: z.string().min(1).max(120),
  description: z.string().max(500), createdAt: z.string().min(1), updatedAt: z.string().min(1),
});

export const localPageSchema = z.object({
  id: z.string().min(1), ownerId: z.string().min(1), projectId: z.string().nullable(), name: z.string().min(1).max(120),
  description: z.string().max(500), themePresetId: themePresetIdSchema, viewportWidth: z.number().int().positive(),
  compositionHash: z.string().min(1), version: z.number().int().min(1), sections: z.array(pageSectionInstanceSchema),
  fullPageReferenceUrl: z.string().nullable(), fullPageReferenceHash: z.string().nullable(), createdAt: z.string().min(1), updatedAt: z.string().min(1),
});

export const storedLocalTokenSchema = mcpTokenRecordSchema.extend({ tokenHash: z.string().min(32) });

export const localDbSchema = z.object({
  projects: z.array(localProjectSchema).default([]),
  pages: z.array(localPageSchema),
  templates: z.array(localTemplateSchema).default([]),
  mcpTokens: z.array(storedLocalTokenSchema),
  cleanupQueue: z.array(z.string()),
});

export type StoredLocalToken = z.infer<typeof storedLocalTokenSchema>;
export type LocalDbData = z.infer<typeof localDbSchema>;
export const emptyLocalDb = (): LocalDbData => ({ projects: [], pages: [], templates: [], mcpTokens: [], cleanupQueue: [] });
