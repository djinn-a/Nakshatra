import { randomUUID } from "node:crypto";
import type { CreateTemplateInput, StudioTemplate } from "@/types";
import { PAGE_PRESETS } from "@/lib/presets";
import { mutateLocalDb, readLocalDb } from "./local-store";

const builtInTemplates = (): StudioTemplate[] =>
  PAGE_PRESETS.map((p) => ({
    id: `builtin-${p.id}`,
    ownerId: null,
    name: p.name,
    description: p.description,
    themePresetId: p.themePresetId,
    items: p.items,
    isBuiltIn: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  }));

export async function listTemplatesByOwner(ownerId: string): Promise<StudioTemplate[]> {
  const db = await readLocalDb();
  const custom: StudioTemplate[] = db.templates
    .filter((t) => t.ownerId === ownerId)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .map((t) => ({ ...t, isBuiltIn: false }));
  return [...custom, ...builtInTemplates()];
}

export async function createUserTemplate(input: CreateTemplateInput): Promise<StudioTemplate> {
  return mutateLocalDb((db) => {
    const now = new Date().toISOString();
    const record = {
      id: randomUUID(),
      ownerId: input.ownerId,
      name: input.name.trim(),
      description: input.description?.trim() ?? "",
      themePresetId: input.themePresetId,
      items: input.items,
      createdAt: now,
      updatedAt: now,
    };
    db.templates.push(record);
    return { ...structuredClone(record), isBuiltIn: false };
  });
}

export async function deleteUserTemplate(ownerId: string, templateId: string): Promise<void> {
  await mutateLocalDb((db) => {
    db.templates = db.templates.filter((t) => !(t.id === templateId && t.ownerId === ownerId));
  });
}

