import { z } from "zod";

export const createMcpTokenInputSchema = z.object({
  label: z.string().trim().min(1).max(80),
});

export const mcpTokenRecordSchema = z.object({
  id: z.string().min(1),
  ownerId: z.string().min(1),
  label: z.string().min(1).max(80),
  tokenPrefix: z.string().min(4),
  lastUsedAt: z.string().nullable(),
  revokedAt: z.string().nullable(),
  createdAt: z.string().min(1),
});
