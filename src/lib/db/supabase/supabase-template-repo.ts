import type { CreateTemplateInput, StudioTemplate, ThemePresetId } from "@/types";
import { PAGE_PRESETS } from "@/lib/presets";
import { createSupabaseDataClient } from "./client";

interface TemplateRow {
  id: string; owner_id: string; name: string; description: string;
  theme_preset_id: string; items: StudioTemplate["items"]; created_at: string;
}

const builtInTemplates = (): StudioTemplate[] =>
  PAGE_PRESETS.map((p) => ({
    id: `builtin-${p.id}`, ownerId: null, name: p.name, description: p.description,
    themePresetId: p.themePresetId, items: p.items, isBuiltIn: true,
    createdAt: "2026-01-01T00:00:00.000Z", updatedAt: "2026-01-01T00:00:00.000Z",
  }));

const mapRow = (r: TemplateRow): StudioTemplate => ({
  id: r.id, ownerId: r.owner_id, name: r.name, description: r.description ?? "",
  themePresetId: (r.theme_preset_id as ThemePresetId) ?? "midnight-dark",
  items: Array.isArray(r.items) ? r.items : [], isBuiltIn: false,
  createdAt: r.created_at, updatedAt: r.created_at,
});

export class SupabaseTemplateRepository {
  constructor(private readonly useAdmin = false) {}

  async listByOwner(ownerId: string): Promise<StudioTemplate[]> {
    const sb = await createSupabaseDataClient(this.useAdmin);
    const { data, error } = await sb.from("templates").select("*").eq("owner_id", ownerId).order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return [...(data ?? []).map((r) => mapRow(r as TemplateRow)), ...builtInTemplates()];
  }

  async create(input: CreateTemplateInput): Promise<StudioTemplate> {
    const sb = await createSupabaseDataClient(this.useAdmin);
    const { data, error } = await sb.from("templates").insert({
      owner_id: input.ownerId, name: input.name.trim(), description: input.description?.trim() ?? "",
      theme_preset_id: input.themePresetId, items: input.items,
    }).select("*").single();
    if (error) throw new Error(error.message);
    return mapRow(data as TemplateRow);
  }

  async delete(ownerId: string, templateId: string): Promise<void> {
    const sb = await createSupabaseDataClient(this.useAdmin);
    const { error } = await sb.from("templates").delete().eq("id", templateId).eq("owner_id", ownerId);
    if (error) throw new Error(error.message);
  }
}
